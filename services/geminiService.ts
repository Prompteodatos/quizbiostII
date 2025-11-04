import { GoogleGenAI, Type } from '@google/genai';
import { QuizMode, Question } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getLanguageName = (langCode: string) => {
    switch(langCode) {
        case 'en': return 'English';
        case 'de': return 'German';
        case 'es':
        default: return 'Spanish';
    }
}


const getPrompt = (mode: QuizMode, numQuestions: number, language: string, options?: { topics?: string[]; hashtag?: string }): string => {
  const numChart = Math.floor(numQuestions / 10);
  const numOutput = Math.floor(numQuestions / 10);
  const langName = getLanguageName(language);
    
  let prompt = `
    You are an expert in biostatistics and an excellent teacher for undergraduate and postgraduate health sciences students.
    Your task is to generate a quiz of ${numQuestions} biostatistics questions of mild to moderate difficulty. The ENTIRE content of the quiz (questions, options, explanations, topics) MUST be in ${langName}.

    The quiz MUST include the following composition:
    - EXACTLY ${numChart} questions of type "graph interpretation".
    - EXACTLY ${numOutput} questions of type "output interpretation".
    - The rest of the questions should be a mix of "simple calculation" and "conceptual/reasoning".

    IMPORTANT RULES:
    1.  For "graph interpretation" questions:
        - You must generate a relevant GRAPH (histogram, boxplot, ROC curve, etc.) as SVG CODE and place it in the "svgChart" field. The SVG must be clear, legible, with labeled axes (in ${langName}), and visually self-contained (no external dependencies, with inline styles).
        - The question must be about interpreting that graph.
    2.  For "output interpretation" questions:
        - You must generate a TABLE or output from a statistical program (like R, SPSS, Stata) and place it as formatted plain text in the "statisticalOutput" field.
        - The question must be about interpreting that output.
    3.  For the remaining questions, maintain a good balance between topics and between "simple calculation" and "conceptual/reasoning".
    4.  Topic diversity: There should be no more than ${Math.max(3, Math.ceil(numQuestions / 4))} questions on the same topic in the entire quiz.

    Each question must have the following JSON structure and all text values MUST be in ${langName}:
    - id: A unique ID.
    - question: The text of the question.
    - options: 4 answer choices (A, B, C, D).
    - answer: The letter of the correct answer.
    - explanation: Detailed explanations for the correct and incorrect options.
    - topic: The biostatistics topic.
    - type: The question type ('cálculo sencillo' | 'conceptual/razonamiento' | 'interpretación de gráfico' | 'interpretación de salida' for Spanish; 'simple calculation' | 'conceptual/reasoning' | 'graph interpretation' | 'output interpretation' for English; 'einfache Berechnung' | 'konzeptionell/schlussfolgernd' | 'Grafikinterpretation' | 'Ausgabeinterpretation' for German).
    - svgChart: (ONLY for type 'graph interpretation') A string with the complete SVG code for the graph.
    - statisticalOutput: (ONLY for type 'output interpretation') A string with the output of the statistical software.
  `;

  switch (mode) {
    case QuizMode.Topic:
      prompt += `\nFocus on the following topics (translate them if necessary to fit the context of your knowledge base, but the output topic field must be in ${langName}): ${options?.topics?.join(', ')}. Maintain the overall balance.`;
      break;
    case QuizMode.Hashtag:
      prompt += `\nFilter the questions to be related to the hashtag: "${options?.hashtag}".`;
      break;
    case QuizMode.Random:
    default:
      prompt += `\nGenerate a random quiz that complies with all the mentioned balance rules.`;
      break;
  }

  prompt += `\nReturn the result exclusively as a JSON object that is an array of ${numQuestions} elements, and that conforms to the provided schema. Do not include any other explanation or text outside the JSON.`;
  return prompt;
};

const questionSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING, description: "Unique question ID, e.g., BIO-101" },
        question: { type: Type.STRING, description: "The text of the question." },
        options: {
            type: Type.OBJECT,
            properties: {
                A: { type: Type.STRING },
                B: { type: Type.STRING },
                C: { type: Type.STRING },
                D: { type: Type.STRING },
            },
            required: ["A", "B", "C", "D"]
        },
        answer: { type: Type.STRING, description: "The letter of the correct option (A, B, C, or D)." },
        explanation: {
            type: Type.OBJECT,
            properties: {
                correct: { type: Type.STRING, description: "Explanation of why the answer is correct." },
                incorrect: {
                    type: Type.OBJECT,
                    properties: {
                        A: { type: Type.STRING, description: "Explanation if A is incorrect." },
                        B: { type: Type.STRING, description: "Explanation if B is incorrect." },
                        C: { type: Type.STRING, description: "Explanation if C is incorrect." },
                        D: { type: Type.STRING, description: "Explanation if D is incorrect." },
                    },
                },
            },
            required: ["correct", "incorrect"]
        },
        topic: { type: Type.STRING, description: "The biostatistics topic." },
        type: { type: Type.STRING, description: "Question type: e.g., 'simple calculation', 'conceptual/reasoning', 'graph interpretation', or 'output interpretation'." },
        svgChart: { type: Type.STRING, description: "Complete SVG code for a graph to interpret. Use only for type 'graph interpretation'." },
        statisticalOutput: { type: Type.STRING, description: "Pre-formatted text of a statistical software output. Use only for type 'output interpretation'." },
    },
    required: ["id", "question", "options", "answer", "explanation", "topic", "type"]
};

export const generateQuiz = async (
  mode: QuizMode,
  numQuestions: number,
  language: string,
  options?: { topics?: string[]; hashtag?: string }
): Promise<Question[]> => {
  const prompt = getPrompt(mode, numQuestions, language, options);

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.ARRAY,
                items: questionSchema,
            },
        },
    });

    const jsonString = response.text;
    const parsedData = JSON.parse(jsonString);

    if (!Array.isArray(parsedData) || parsedData.length === 0) {
        throw new Error('La respuesta de la API no es un array de preguntas válido.');
    }

    // Gemini might not perfectly adhere to option keys in explanation.incorrect. Let's fix it.
    return parsedData.map(q => {
        const incorrectExplanations: { [key: string]: string } = {};
        const optionsKeys = Object.keys(q.options) as Array<keyof Question['options']>;
        
        for (const key of optionsKeys) {
            if (key !== q.answer && q.explanation.incorrect && q.explanation.incorrect[key]) {
                incorrectExplanations[key] = q.explanation.incorrect[key];
            }
        }
        q.explanation.incorrect = incorrectExplanations;
        return q as Question;
    });

  } catch (error) {
    console.error('Error fetching from Gemini API:', error);
    throw new Error('No se pudieron generar las preguntas. Por favor, revisa tu conexión o la configuración de la API.');
  }
};
