import React from 'react';

export const EnterpretLogo: React.FC = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 0L16.45 6.55L23 9L16.45 11.45L14 18L11.55 11.45L5 9L11.55 6.55L14 0Z" fill="url(#paint0_linear_1_2)"/>
        <path d="M21 16L22.45 19.55L26 21L22.45 22.45L21 26L19.55 22.45L16 21L19.55 19.55L21 16Z" fill="url(#paint1_linear_1_2)"/>
        <path d="M5 18L6.45 21.55L10 23L6.45 24.45L5 28L3.55 24.45L0 23L3.55 21.55L5 18Z" fill="url(#paint2_linear_1_2)"/>
        <defs>
            <linearGradient id="paint0_linear_1_2" x1="5" y1="9" x2="23" y2="9" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A855F7"/>
                <stop offset="1" stopColor="#EC4899"/>
            </linearGradient>
            <linearGradient id="paint1_linear_1_2" x1="16" y1="21" x2="26" y2="21" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A855F7"/>
                <stop offset="1" stopColor="#EC4899"/>
            </linearGradient>
            <linearGradient id="paint2_linear_1_2" x1="0" y1="23" x2="10" y2="23" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A855F7"/>
                <stop offset="1" stopColor="#EC4899"/>
            </linearGradient>
        </defs>
    </svg>
);

export const EnterpretLogoAbstract: React.FC = () => (
    <svg width="256" height="256" viewBox="0 0 28 28" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 0L16.45 6.55L23 9L16.45 11.45L14 18L11.55 11.45L5 9L11.55 6.55L14 0Z"/>
        <path d="M21 16L22.45 19.55L26 21L22.45 22.45L21 26L19.55 22.45L16 21L19.55 19.55L21 16Z"/>
        <path d="M5 18L6.45 21.55L10 23L6.45 24.45L5 28L3.55 24.45L0 23L3.55 21.55L5 18Z"/>
    </svg>
)

export const ChevronDown: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

export const PlayIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const LinkedInIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
);

export const TwitterIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.616 1.911 2.396 3.223 4.491 3.264-2.135 1.667-4.83 2.648-7.75 2.648-.505 0-1.001-.03-1.488-.088 2.759 1.768 6.041 2.796 9.576 2.796 11.422 0 17.589-9.524 17.37-17.753.974-.699 1.82-1.575 2.486-2.585z"/></svg>
);

export const YouTubeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
);

export const RightArrowIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
);

const IconShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full">
        {children}
    </svg>
);

export const PlatformIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></IconShell>;
export const AggregateIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h14.25M3 9h9.75M3 13.5h5.25m5.25-.75L17.25 9m0 0L21 12.75M17.25 9v10.5" /></IconShell>;
export const AnalyzeIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></IconShell>;
export const CopilotIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 21.75l-.648-1.188a2.25 2.25 0 01-1.47-1.47l-1.188-.648 1.188-.648a2.25 2.25 0 011.47-1.47l.648-1.188.648 1.188a2.25 2.25 0 011.47 1.47l1.188.648-1.188.648a2.25 2.25 0 01-1.47 1.47z" /></IconShell>;
export const ActIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M12.75 15l3-3m0 0l-3-3m3 3h-7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></IconShell>;
export const IntegrationsIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.25m11.25 0h8.25a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9.75a2.25 2.25 0 00-2.25 2.25v9.75a2.25 2.25 0 002.25 2.25h1.5" /></IconShell>;
export const ChangelogIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" /></IconShell>;
export const CustomersIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.14 5.448c-3.286.54-6.57 0-9.856-1.545a3 3 0 01-4.682-2.72 8.986 8.986 0 013.741-.479m7.14 5.448a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077m7.14 5.448A3 3 0 0018 21.75l-4.244-4.244m0 0a3 3 0 00-4.243-4.243m4.243 4.243l-4.243 4.244M12 12a3 3 0 11-6 0 3 3 0 016 0z" /></IconShell>;
export const ProductTeamIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25m-9-5.25v9l9 5.25m0-9v9" /></IconShell>;
export const SupportTeamIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.056 3 12s4.03 8.25 9 8.25z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75h.008v.008H12v-.008zM7.5 12.75h.008v.008H7.5v-.008zm7.5 0h.008v.008h-.008v-.008z" /></IconShell>;
export const ResearchTeamIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" /><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" /></IconShell>;
export const VoCTeamIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M10.34 3.75c.16-.04.33-.06.51-.06.17 0 .34.02.5.06l1.24 16.32a.5.5 0 01-.48.56l-2.05-.15a.5.5 0 01-.48-.56L10.34 3.75zM14 6.75a3 3 0 013 3v3.75a3 3 0 01-3 3h-1.5" /><path strokeLinecap="round" strokeLinejoin="round" d="M9 16.5h-1.5a3 3 0 01-3-3V9.75a3 3 0 013-3H9" /></IconShell>;
export const BlogIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></IconShell>;
export const TemplatesIcon: React.FC = () => <IconShell><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></IconShell>;

export const GoogleLogo: React.FC = () => (
    <svg className="w-4 h-4" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <path fill="#4285F4" d="M24 9.5c3.9 0 6.9 1.6 8.5 3.1l6.4-6.4C34.6 2.3 29.8 0 24 0 14.9 0 7.3 5.4 4.3 12.9l7.4 5.8C13.5 13.5 18.3 9.5 24 9.5z"></path>
        <path fill="#34A853" d="M46.2 25.4c0-1.7-.2-3.4-.5-5H24v9.5h12.5c-.5 3.1-2.2 5.7-4.8 7.5l7.3 5.7c4.3-4 6.7-9.9 6.7-16.7z"></path>
        <path fill="#FBBC05" d="M11.7 28.7c-.5-1.5-.7-3.1-.7-4.7s.2-3.2.7-4.7l-7.4-5.8C2.5 17.5 1.5 20.7 1.5 24s1 6.5 4.8 10.5l7.4-5.8z"></path>
        <path fill="#EA4335" d="M24 48c5.8 0 10.6-1.9 14.1-5.2l-7.3-5.7c-1.9 1.3-4.3 2-7.3 2-5.6 0-10.4-3.7-12.1-8.8l-7.4 5.8C7.3 42.6 14.9 48 24 48z"></path>
        <path fill="none" d="M0 0h48v48H0z"></path>
    </svg>
);

export const MailIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

export const LockIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

export const CheckCircleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="url(#paint0_linear_icon)" stroke="url(#paint1_linear_icon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 12L11 14L15 10" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
            <linearGradient id="paint0_linear_icon" x1="2" y1="12" x2="22" y2="12" gradientUnits="userSpaceOnUse">
                <stop stopColor="#D946EF"/>
                <stop offset="1" stopColor="#EC4899"/>
            </linearGradient>
            <linearGradient id="paint1_linear_icon" x1="2" y1="12" x2="22" y2="12" gradientUnits="userSpaceOnUse">
                 <stop stopColor="#D946EF"/>
                <stop offset="1" stopColor="#EC4899"/>
            </linearGradient>
        </defs>
    </svg>
);


export const PlusCircleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const MinusCircleIcon: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

// New Product Dropdown Icons
export const UnifiedFeedbackIcon: React.FC = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="unifiedFeedback" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity:1}} />
            </linearGradient>
        </defs>
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="url(#unifiedFeedback)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);

export const KnowledgeGraphIcon: React.FC = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="knowledgeGraph" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity:1}} />
            </linearGradient>
        </defs>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="url(#knowledgeGraph)"/>
    </svg>
);

export const InsightsIcon: React.FC = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="insights" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity:1}} />
            </linearGradient>
        </defs>
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" stroke="url(#insights)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);

export const SyncedUsersIcon: React.FC = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="syncedUsers" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity:1}} />
            </linearGradient>
        </defs>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="url(#syncedUsers)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);

export const WisdomIcon: React.FC = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="wisdom" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity:1}} />
            </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" stroke="url(#wisdom)" strokeWidth="2" fill="none"/>
        <path d="M12 6v6l4 2" stroke="url(#wisdom)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);

export const CloseLoopIcon: React.FC = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="closeLoop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity:1}} />
            </linearGradient>
        </defs>
        <path d="M21 12a9 9 0 11-6.219-8.56" stroke="url(#closeLoop)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);

export const QualityMonitorIcon: React.FC = () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="qualityMonitor" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity:1}} />
                <stop offset="100%" style={{stopColor: '#ec4899', stopOpacity:1}} />
            </linearGradient>
        </defs>
        <path d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="url(#qualityMonitor)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
);