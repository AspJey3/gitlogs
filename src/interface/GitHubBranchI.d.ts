export interface GitHubBranch {
    name: string;
    commit: {
        sha: string;
        url: string;
    };
    protected: boolean;
    protection: {
        enabled: boolean;
        required_status_checks: {
            enforcement_level?: string;
            contexts?: string[];
            checks?: { context: string; app_id: number | null }[];
        };
    };
    protection_url: string;
}