
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ViralContent, Platform, ViralStyle, ViralIdea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Um título interno chamativo para o projeto" },
    hook: { type: Type.STRING, description: "Os primeiros segundos de áudio/texto para prender a atenção imediatamente" },
    script: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          scene_number: { type: Type.INTEGER },
          visual_description: { type: Type.STRING, description: "Direção visual detalhada para a câmera/editor" },
          audio_script: { type: Type.STRING, description: "O que é falado ou o texto na tela" },
          duration_seconds: { type: Type.NUMBER, description: "Duração estimada desta cena/segmento" }
        },
        required: ["scene_number", "visual_description", "audio_script", "duration_seconds"]
      }
    },
    caption: { type: Type.STRING, description: "Legenda viral para a postagem social" },
    hashtags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "5-10 hashtags otimizadas" },
    thumbnail_text: { type: Type.STRING, description: "Texto curto para colocar na capa do vídeo" },
    cta: { type: Type.STRING, description: "Chamada para Ação (CTA) forte no final" },
    estimated_virality_score: { type: Type.NUMBER, description: "Uma pontuação fictícia de IA de 85-99" }
  },
  required: ["title", "hook", "script", "caption", "hashtags", "thumbnail_text", "cta", "estimated_virality_score"]
};

const ideasSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    ideas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Título curto da ideia" },
          concept: { type: Type.STRING, description: "Explicação resumida do conceito do vídeo" },
          why_it_works: { type: Type.STRING, description: "Por que isso vai viralizar (psicologia)" },
          difficulty: { type: Type.STRING, enum: ["Iniciante", "Intermediário", "Avançado"] }
        },
        required: ["title", "concept", "why_it_works", "difficulty"]
      }
    }
  },
  required: ["ideas"]
};

export const generateViralContent = async (
  topic: string,
  style: ViralStyle,
  platform: Platform,
  duration?: string
): Promise<ViralContent> => {
  
  let promptContext = "";

  if (platform === 'YouTube Long') {
    promptContext = `
      Tarefa: Crie um roteiro DETALHADO para um vídeo LONGO de YouTube (Horizontal).
      Duração Alvo: Aprox. ${duration || '10 minutos'}.
      
      Estrutura Obrigatória:
      1. Intro/Hook (0:00-1:00): Gancho fortíssimo para prender a retenção.
      2. Desenvolvimento: Divida o conteúdo em 'Capítulos' ou 'Cenas' lógicas profundas.
      3. Conclusão: Resumo e CTA.
      
      Importante: Como é um vídeo longo, o campo 'script' deve conter cenas mais longas e detalhadas, focando em retenção de longo prazo e valor educativo/entretenimento.
    `;
  } else {
    promptContext = `
      Tarefa: Crie um roteiro de vídeo curto (short-form) altamente viral (TikTok/Reels/Shorts).
      Requisitos:
      1. O HOOK (primeiros 3s) deve ser impossível de ignorar.
      2. Ritmo acelerado.
    `;
  }

  const prompt = `
    Você é a VIRALFORGE AI, uma engenheira de elite em marketing viral.
    
    ${promptContext}
    
    Tópico: "${topic}"
    Estilo: "${style}" (Ex: se 'Dark Psychology', seja misterioso. Se 'Luxury', seja premium).
    Plataforma: "${platform}"
    
    Requisitos Gerais:
    1. O CONTEÚDO DEVE SER 100% EM PORTUGUÊS DO BRASIL.
    2. Inclua direções visuais específicas.
    3. A linguagem deve ser impactante.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8, 
      },
    });

    const text = response.text;
    if (!text) throw new Error("Sem resposta da IA");

    return JSON.parse(text) as ViralContent;
  } catch (error) {
    console.error("Erro na geração do ViralForge:", error);
    throw error;
  }
};

export const generateViralIdeas = async (niche: string): Promise<ViralIdea[]> => {
  const prompt = `
    Atue como um estrategista viral.
    Gere 4 ideias de vídeos ALTAMENTE virais para o nicho/tópico: "${niche}".
    
    Foque em:
    1. Quebra de padrão.
    2. Polêmica leve ou curiosidade extrema.
    3. Tendências atuais.
    
    Se o nicho for vazio, gere ideias para um nicho aleatório em alta.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: ideasSchema,
        temperature: 0.85,
      },
    });

    const text = response.text;
    if (!text) throw new Error("Sem resposta da IA");

    return JSON.parse(text).ideas as ViralIdea[];
  } catch (error) {
    console.error("Erro ao gerar ideias:", error);
    throw error;
  }
};

export const generateThumbnailImage = async (
  topic: string,
  style: string,
  textOverlay: string,
  aspectRatio: "9:16" | "16:9" = "9:16"
): Promise<string> => {
  const prompt = `
    Generate a hyper-engaging, viral thumbnail for a video (${aspectRatio === '16:9' ? 'YouTube Landscape' : 'Vertical Short'}).
    
    **SUBJECT**: A visual metaphor or literal representation of: "${topic}".
    **STYLE**: ${style} aesthetic.
    
    **COMPOSITION & VISUALS**:
    1. **High Contrast & Saturation**: Use deep shadows and neon/vibrant highlights to pop against backgrounds.
    2. **Central Focus**: The main subject should be explosive or highly detailed.
    3. **Cinematic Quality**: 8k resolution, ray-tracing, volumetric lighting, Unreal Engine 5 render style.
    4. **Facial Expression**: If a person is present, use extreme emotion (shock, joy, fear).
    
    **TEXT REQUIREMENT**:
    Render the text "${textOverlay}" in a MASSIVE, BOLD, SANS-SERIF FONT.
    The text must be legible with a glow or drop shadow.
    
    **GOAL**:
    High Click-Through Rate (CTR). Stop the scroll.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
            aspectRatio: aspectRatio
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
       if (part.inlineData) {
         return `data:image/png;base64,${part.inlineData.data}`;
       }
    }
    throw new Error("Não foi possível gerar a imagem.");
  } catch (error) {
    console.error("Erro na geração de Thumbnail:", error);
    throw error;
  }
};

export const generateSceneImage = async (
  visualDescription: string,
  style: string,
  aspectRatio: "9:16" | "16:9"
): Promise<string> => {
  const prompt = `
    Create a highly detailed, cinematic still frame for a video shot.
    
    **SCENE DESCRIPTION**: ${visualDescription}
    **STYLE**: ${style} aesthetic.
    **FORMAT**: ${aspectRatio === '16:9' ? 'Cinematic Widescreen' : 'Vertical Fullscreen Social Media'}.
    
    **REQUIREMENTS**:
    - Photorealistic or high-end 3D render (Unreal Engine 5 style).
    - Perfect lighting matching the mood of the scene.
    - NO TEXT overlay. This is a raw video frame.
    - Composition should follow rule of thirds.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
            aspectRatio: aspectRatio
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
       if (part.inlineData) {
         return `data:image/png;base64,${part.inlineData.data}`;
       }
    }
    throw new Error("Não foi possível gerar a imagem da cena.");
  } catch (error) {
    console.error("Erro na geração da Imagem da Cena:", error);
    throw error;
  }
};
