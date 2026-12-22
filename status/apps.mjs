// Apps and building blocks shown on /status and in the weekly report.
// hosting: 'vercel' (live commit from /version.json, else the GitHub Production deployment),
//          'sites' (ChatGPT Sites: only /version.json can tell what is live).
export const OWNER = 'sjoerdvanloon';

export const apps = [
  { name: 'Sjoerds Projecten', repo: 'AppCollectionV1', url: 'https://www.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'MiniPaint', repo: 'MiniPaintV1', url: 'https://minipaint-workshop.sjoerdvanloon83.chatgpt.site', hosting: 'sites' },
  { name: 'Spellenkast', repo: 'sjoerds-spellenkast', url: 'https://spellenkast.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'ArtAtlas', repo: 'ArtAtlasV1', url: 'https://artatlas.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Arkham Horror 1987', repo: 'ArkhamHorror1987', url: 'https://arkham1987.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Arkham Horror 2005', repo: 'ArkhamHorror2005', url: 'https://arkham2005.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Lost Cities Roll & Write', repo: 'lost-cities-roll-write', branch: 'master', url: 'https://lostcities.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Expeditions Automa', repo: 'AutomaV1', url: 'https://automa.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Eldritch Horror', repo: 'eldritch-horror-thematic-builder', url: 'https://eldritchhorror.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'AI Model Explorer', repo: 'ai-model-explorer', branch: 'master', url: 'https://aimodels.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'MeepleMentor', repo: 'MeepleMentorV1', url: 'https://meeplementor.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'ClusterLab', repo: 'ClusterLabV1', url: 'https://clusterlab.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'FilmAgenda', repo: 'FilmAgendaV1', url: 'https://filmagenda.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'ErrorLog', repo: 'ErrorLogV1', url: 'https://errorlog.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'FeedbackKit', repo: 'FeedbackKitV1', url: 'https://feedbackkit.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Library tracker', repo: 'LibraryTrackerV1', url: 'https://librarytracker.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'EmailKit', repo: 'EmailKitV1', url: 'https://emailkit.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'WFC Playground', repo: 'WaveFunctionCollapseV1', url: 'https://wfclab.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'DreamQuester', repo: 'DreamQuesterV1', url: 'https://dreamcartographers.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Shoot Them Again In The Body', repo: 'ShootThemAgainInTheBodyV2', url: 'https://shootthemagaininthebody.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Resource Graph', repo: 'ResourceGraphV1', url: 'https://resourcegraph.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'NoisyMap', repo: 'NoisyMapV2', url: 'https://noisymap.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'TsSynth', repo: 'TsSynthV1', url: 'https://synth.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Arcade', repo: 'ArcadeV1', url: 'https://arcade.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Voxel Siege', repo: 'VoxelSiegeV1', url: 'https://voxelsiege.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'CapyBooty', repo: 'CapybuttsV1', url: 'https://capybutts.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'GibLab', repo: 'GibLabV1', url: 'https://giblab.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'Most Horrible Personal Page 1997', repo: 'MostHorriblePersonalPage1997', url: 'https://most-horrible-personal-page-1997.vercel.app', hosting: 'vercel' },
  { name: 'Voltage Lab', repo: 'VoltageLabV1', url: 'https://voltage-lab-synth.sjoerdvanloon83.chatgpt.site', hosting: 'sites' },
  { name: 'Pick a Pen: Crypts', repo: 'PickAPenCryptsV1', url: 'https://crypts-pass-and-play.sjoerdvanloon83.chatgpt.site', hosting: 'sites' },
  { name: 'Reading Room', repo: 'ReadingRoomV1', url: 'https://sjoerd-reading-room.sjoerdvanloon83.chatgpt.site', hosting: 'sites' },
  { name: 'Centrale inlog', repo: 'SignInKitV1', url: 'https://auth.sjoerdvanloon.nl', hosting: 'vercel' },
  { name: 'SjoerdUi-documentatie', repo: 'SjoerdUiV1', url: 'https://ui.sjoerdvanloon.nl', hosting: 'vercel' }
];

// branch: the production branch when it is not 'main'.
// Libraries are released as git tags; "unreleased" means commits on main since the newest tag.
export const libraries = [
  { name: 'HealthKit', repo: 'HealthKitV1' },
  { name: 'SjoerdUi', repo: 'SjoerdUiV1' },
  { name: 'SignInKit', repo: 'SignInKitV1' },
  { name: 'BlueprintKit', repo: 'BlueprintKitV1' },
  { name: 'EventLog', repo: 'EventLogV1' },
  { name: 'StorageKit', repo: 'StorageKitV1' },
  { name: 'MediaKit', repo: 'MediaKitV1' },
  { name: 'SharingIsCaring', repo: 'SharingIsCaringV1' },
  { name: 'PerfDash', repo: 'PerfDashV1' },
  { name: 'AppReg', repo: 'AppRegV1' },
  { name: 'ArkhamHorrorCore', repo: 'ArkhamHorrorCore' },
  { name: 'Gaming Together Matters', repo: 'GamingTogetherMattersV1' },
  { name: 'FriendsAreForever', repo: 'FriendsAreForeverV1' },
  { name: 'SimilarKit', repo: 'SimilarKitV1' },
  { name: 'AdminKit', repo: 'AdminKitV1' },
  { name: 'AssetKit', repo: 'AssetKitV1' },
  { name: 'AppKeys', repo: 'AppKeysV1' },
  { name: 'JobKit', repo: 'JobKitV1' },
  { name: 'RestoreKit', repo: 'RestoreKitV1' },
  { name: 'GameSimulatorKit', repo: 'GameSimulatorKitV1' },
  { name: 'AiKit', repo: 'AiKitV1' },
  { name: 'VendorKit', repo: 'VendorKit' },
  { name: 'ScraperKit', repo: 'ScraperKitV1' },
  { name: 'RepoKit', repo: 'RepoKitV1' }
];
