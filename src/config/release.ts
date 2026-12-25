export interface ReleaseConfig {
  appName: string;
  appVersion: string;
  releaseStatus: string;
  platform: string;
  /**
   * Set to a verified public installer URL (e.g., GitHub Release asset) when
   * published. Leave null to display "Windows download coming soon".
   */
  downloadUrl: string | null;
  releaseNotesUrl: string;
  repositoryUrl: string;
}

export const RELEASE_CONFIG: ReleaseConfig = {
  appName: 'ClipStack',
  appVersion: '1.0.0',
  releaseStatus: 'Latest Release',
  platform: 'Windows 10 / 11 (64-bit)',
  downloadUrl:
    'https://github.com/smarthsharma07/ClipStack/releases/download/v1.0.0/ClipStack-1.0.0.Setup.exe',
  releaseNotesUrl: 'https://github.com/smarthsharma07/ClipStack/releases/tag/v1.0.0',
  repositoryUrl: 'https://github.com/smarthsharma07/ClipStack',
};
