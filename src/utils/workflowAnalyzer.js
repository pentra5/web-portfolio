// AI-powered workflow analyzer
export const analyzeWorkflow = (workflowData) => {
    if (!workflowData || !workflowData.nodes) {
        return {
            summary: "No workflow data available.",
            capabilities: [],
            outputs: [],
            nodeCount: 0,
            complexity: "Unknown"
        };
    }

    const nodes = workflowData.nodes;
    const connections = workflowData.connections || {};

    // Analyze workflow patterns
    const nodeTypes = {};
    const triggers = [];
    const integrations = new Set();
    const hasDataProcessing = false;
    const hasConditionalLogic = false;
    const hasLoops = false;

    // Detect patterns
    let hasTrigger = false;
    let hasWebhook = false;
    let hasSchedule = false;
    let hasDatabase = false;
    let hasAPI = false;
    let hasNotifications = false;
    let hasDataTransform = false;
    let hasConditionals = false;
    let hasUserInteraction = false;

    nodes.forEach(node => {
        const type = node.type || 'unknown';
        const name = node.name || '';
        nodeTypes[type] = (nodeTypes[type] || 0) + 1;

        // Detect trigger types
        if (type.includes('webhook')) {
            hasTrigger = true;
            hasWebhook = true;
            triggers.push('webhook');
        } else if (type.includes('schedule') || type.includes('cron')) {
            hasTrigger = true;
            hasSchedule = true;
            triggers.push('schedule');
        } else if (type.includes('trigger')) {
            hasTrigger = true;
            triggers.push('trigger');
        }

        // Detect integrations and capabilities
        if (type.includes('telegram')) {
            integrations.add('Telegram');
            hasNotifications = true;
            hasUserInteraction = true;
        } else if (type.includes('slack')) {
            integrations.add('Slack');
            hasNotifications = true;
        } else if (type.includes('discord')) {
            integrations.add('Discord');
            hasNotifications = true;
        } else if (type.includes('email') || type.includes('gmail')) {
            integrations.add('Email');
            hasNotifications = true;
        } else if (type.includes('whatsapp')) {
            integrations.add('WhatsApp');
            hasNotifications = true;
            hasUserInteraction = true;
        }

        if (type.includes('postgres') || type.includes('mysql') || type.includes('mongodb')) {
            hasDatabase = true;
            const dbType = type.includes('postgres') ? 'PostgreSQL' : type.includes('mysql') ? 'MySQL' : 'MongoDB';
            integrations.add(dbType);
        }

        if (type.includes('http') || type.includes('api')) {
            hasAPI = true;
        }

        if (type.includes('sheets') || type.includes('google')) {
            integrations.add('Google Sheets');
        }

        if (type.includes('filter') || type.includes('function') || type.includes('code') || type.includes('set') || type.includes('merge')) {
            hasDataTransform = true;
        }

        if (type.includes('if') || type.includes('switch') || name.toLowerCase().includes('check')) {
            hasConditionals = true;
        }
    });

    // Calculate complexity
    const nodeCount = nodes.length;
    const connectionCount = Object.keys(connections).length;
    let complexity = "Simple";
    if (nodeCount > 10 || connectionCount > 8) complexity = "Complex";
    else if (nodeCount > 5 || connectionCount > 4) complexity = "Moderate";

    // Generate intelligent, high-level summary
    let summary = "";

    // Determine workflow purpose based on patterns
    let workflowPurpose = "";

    if (hasUserInteraction && hasConditionals) {
        workflowPurpose = "Interactive Bot Automation";
    } else if (hasAPI && hasDatabase) {
        workflowPurpose = "Data Integration & Storage System";
    } else if (hasNotifications && hasDataTransform) {
        workflowPurpose = "Smart Notification System";
    } else if (hasSchedule && hasDatabase) {
        workflowPurpose = "Scheduled Data Processing";
    } else if (hasWebhook && hasAPI) {
        workflowPurpose = "API Integration Automation";
    } else {
        workflowPurpose = "Automated Workflow";
    }

    // Build description
    summary += `**${workflowPurpose}**\n\n`;

    // What it does
    summary += `**What This Automation Does:**\n`;

    if (hasUserInteraction) {
        summary += `• Responds to user commands and interactions in real-time\n`;
    }

    if (hasConditionals && hasDataTransform) {
        summary += `• Intelligently processes and filters data based on conditions\n`;
    } else if (hasDataTransform) {
        summary += `• Transforms and processes incoming data automatically\n`;
    }

    if (hasAPI) {
        summary += `• Fetches data from external APIs and web services\n`;
    }

    if (hasDatabase) {
        summary += `• Stores and manages data in database for persistence\n`;
    }

    if (hasNotifications) {
        const platforms = Array.from(integrations).filter(i =>
            ['Telegram', 'Slack', 'Discord', 'Email', 'WhatsApp'].includes(i)
        );
        if (platforms.length > 0) {
            summary += `• Sends notifications and updates via ${platforms.join(', ')}\n`;
        }
    }

    summary += '\n';

    // Key Features
    const features = [];
    if (hasConditionals) features.push('Smart decision-making logic');
    if (hasUserInteraction) features.push('Interactive user commands');
    if (hasDataTransform) features.push('Automated data processing');
    if (hasDatabase) features.push('Persistent data storage');
    if (hasAPI) features.push('External API integration');
    if (hasSchedule) features.push('Scheduled execution');
    if (hasWebhook) features.push('Real-time webhook triggers');

    if (features.length > 0) {
        summary += `**Key Features:** ${features.join(' • ')}\n\n`;
    }

    // Integrations
    if (integrations.size > 0) {
        summary += `**Connected Platforms:** ${Array.from(integrations).join(', ')}\n\n`;
    }

    // Result summary
    const automationLevel = nodeCount > 15 ? 'highly sophisticated' : nodeCount > 8 ? 'advanced' : 'streamlined';
    summary += `**Result:** A ${automationLevel} ${complexity.toLowerCase()} automation with ${nodeCount} connected nodes, `;
    summary += `running ${hasTrigger ? 'automatically' : 'on-demand'} with zero manual intervention.`;

    // Generate capabilities
    const capabilities = [];
    if (hasUserInteraction) capabilities.push('Interactive command handling');
    if (hasConditionals) capabilities.push('Intelligent decision-making');
    if (hasDataTransform) capabilities.push('Automated data processing');
    if (hasDatabase) capabilities.push('Data persistence & storage');
    if (hasAPI) capabilities.push('External API integration');
    if (hasNotifications) capabilities.push('Multi-channel notifications');
    if (integrations.size > 2) capabilities.push(`Connects ${integrations.size}+ platforms`);

    // Generate outputs
    const outputs = [];
    if (hasNotifications) {
        const notifPlatforms = Array.from(integrations).filter(i =>
            ['Telegram', 'Slack', 'Discord', 'Email', 'WhatsApp'].includes(i)
        );
        notifPlatforms.forEach(p => outputs.push(`${p} notifications`));
    }
    if (hasDatabase) outputs.push('Stored data records');
    if (hasAPI) outputs.push('API responses');

    return {
        summary: summary || "This workflow automates tasks with intelligent data processing.",
        capabilities: capabilities.length > 0 ? capabilities : ['Task automation'],
        outputs: outputs.length > 0 ? [...new Set(outputs)] : ['Processed data'],
        nodeCount,
        connectionCount,
        complexity,
        integrations: Array.from(integrations),
        workflowType: workflowPurpose
    };
};
