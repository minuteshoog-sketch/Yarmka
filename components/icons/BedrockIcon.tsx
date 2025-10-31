
import React from 'react';

export const BedrockIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" viewBox="0 0 24 24" {...props}>
        <path fill="#4CAF50" d="M12 2L2 7v10l10 5 10-5V7L12 2z"></path>
        <path fill="#81C784" d="M12 2v10l-10-5 10-5z"></path>
        <path fill="#66BB6A" d="M12 2v10l10-5-10-5z"></path>
        <path fill="#388E3C" d="M2 17l10 5v-10L2 7v10z"></path>
        <path fill="#43A047" d="M22 17l-10 5v-10l10-5v10z"></path>
        <title>Bedrock Edition</title>
    </svg>
);