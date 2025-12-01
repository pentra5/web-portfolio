// Gemini API integration for workflow analysis
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export const analyzeWorkflowWithAI = async (workflowData, apiKey) => {
    if (!apiKey) {
        throw new Error('Gemini API key is required');
    }

    if (!workflowData || !workflowData.nodes) {
        throw new Error('Invalid workflow data');
    }

    const nodeCount = workflowData.nodes.length;
    const connections = workflowData.connections || {};

    // Create a simplified version of workflow for analysis
    const simplifiedWorkflow = {
        nodeCount: nodeCount,
        connectionCount: Object.keys(connections).length,
        nodes: workflowData.nodes.map(node => ({
            name: node.name,
            type: node.type,
            parameters: node.parameters
        }))
    };

    const prompt = `Analyze this n8n automation workflow and create a professional, client-friendly description.

Workflow JSON:
${JSON.stringify(simplifiedWorkflow, null, 2)}

Please provide:
1. **Workflow Title**: A catchy 3-5 word title that describes what this automation does
2. **What It Does**: 3-5 bullet points explaining the main capabilities (what problems it solves, what it automates)
3. **Key Features**: List of standout features (e.g., "Real-time notifications", "Smart data filtering")
4. **Connected Platforms**: List of integrated platforms/services
5. **Business Value**: 1 sentence about the ROI or time saved

Format your response EXACTLY like this (use markdown):

**[Workflow Title]**

**What This Automation Does:**
• [First capability]
• [Second capability]
• [Third capability]

**Key Features:** [Feature 1] • [Feature 2] • [Feature 3]

**Connected Platforms:** [Platform 1, Platform 2]

**Business Value:** [One sentence about ROI/value]

**Result:** A [sophistication level] automation with ${nodeCount} nodes, running [automatically/on-demand] with zero manual intervention.

Important:
- Focus on BUSINESS VALUE, not technical details
- Use simple language that clients understand
- Be concise but compelling
- Don't mention node names unless they're platform names (like "Slack", "PostgreSQL")`;

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.9,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 1024,
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Gemini API error: ${response.status}`);
        }

        const data = await response.json();
        const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

        if (!generatedText) {
            throw new Error('No response from Gemini API');
        }

        return {
            summary: generatedText.trim(),
            nodeCount,
            connectionCount: Object.keys(connections).length,
            source: 'gemini-ai'
        };

    } catch (error) {
        console.error('Gemini API error:', error);
        throw error;
    }
};
