import * as PIXI from "pixi.js";
import { Howl } from "howler";
export interface Credential {
    id: string;
    type: string;
    username: string;
    playerid: string;
    level: number;
    title: string;
    skill: number;
    accounttype: string;
    ts: number;
    products: Record<string, any>;
    customization: Record<string, any>;
    ciphertext: string;
    clan_id: number;
    clan_name: string;
    clan_role: string;
    addr: string;
    version: string;
}

export interface SubmenuButton extends PIXI.Container<PIXI.ContainerChild> {
    background: PIXI.Graphics;
    icon: PIXI.Graphics;
    label: any;
    cardWidth: number;
    cardHeight: number;
    draw(hovered?: boolean): void;
}

export interface ContentMenuTab extends PIXI.Graphics {
    menuTab?: {
        label: PIXI.Text;
        width: number;
        height: number;
        active: boolean;
        hovered: boolean;
    };
}

declare var analyticsconfig: {};
declare const FraglineAnalyticsConfig: {
    measurementId: string;
    enabled: boolean;
    allowDevelopment: boolean;
    debug: boolean;
    sendPlayerIds: boolean;
    consent: {
        controllerName: string;
        contactEmail: string;
        privacyUrl: string;
    };
};
declare var analyticstracker: {};
declare class AnalyticsTracker {
    transport: any;
    clock: () => number;
    origin: string;
    sendPlayerIds: boolean;
    panel: any;
    state: any;
    accountStatus: string;
    enabled: boolean;
    foreground: boolean;
    suspended: boolean;
    suspendedAt: number;
    matchClosedOnSuspend: boolean;
    last: number;
    panelTimer: {
        start: any;
        active: number;
    } | null;
    stateTimer: {
        start: any;
        active: number;
    } | null;
    auxiliary: Map<any, any>;
    match: {
        start: any;
        active: number;
        key: any;
        played: boolean;
    } | null;
    flow: {
        start: any;
        active: number;
        matchmaking: number;
    } | {
        start: any;
        active: number;
        matchmaking: number;
    } | null;
    reportedPlayTime: number;
    joins: number;
    reportedPlaySession: boolean;
    playerId: number | null;
    newAccounts: Set<any>;
    page: string;
    previousPage: string;
    constructor(a: any, b?: () => number, c?: string, d?: boolean);
    now(): number;
    seconds(a: any): number;
    timer(a: any): {
        start: any;
        active: number;
    };
    tick(): number;
    emit /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    identify(): void;
    setEnabled(a: any): void;
    markNewAccount(a: any): void;
    setAccount(a: any): void;
    setForeground(a: any): void;
    checkpoint(): void;
    reportGameplay(): void;
    menuAvailable(): void;
    matchmaking(): void;
    joinFailed(): void;
    enterMatch /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    endMatch /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    leaveMatch(a: any, b?: boolean): void;
    durations /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        elapsed_seconds: number;
        active_seconds: number;
    };
    endState(a: any): void;
    changeState /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setPanel(a: any): void;
    closePanel(a: any): void;
    setAuxiliaryPanels(a: any): void;
    openPanel(a?: any): void;
    view(): void;
    terminate(a?: boolean): void;
    restore(): void;
}
declare var analyticsconsent: {};
declare class AnalyticsConsent {
    options: {};
    clock: () => number;
    listeners: Set<any>;
    mounted: boolean;
    channel: BroadcastChannel | null;
    status: HTMLSpanElement | null;
    panel: HTMLElement | null;
    record: any;
    static get(a?: {}): any;
    constructor(a?: {}, b?: () => number);
    get granted(): boolean;
    get hasChoice(): boolean;
    subscribe(a: any): () => boolean;
    start(): void;
    choose(a: any): void;
    open(): void;
    read(): any;
    cookieScope(): string;
    sync(): void;
    clearAnalyticsCookies(): void;
    render(a?: boolean): void;
    mount(): void;
}
declare namespace AnalyticsConsent {
    var Key: string;
    var Lifetime: number;
    var Style: string;
}
declare var analytics: {};
declare class AnalyticsPanels {
    tracker: any;
    root: any;
    entries: Map<any, any>;
    observed: WeakSet<WeakKey>;
    owners: WeakMap<WeakKey, any>;
    scheduled: boolean;
    constructor(a: any, b?: any);
    register /** @param {any} a @param {any} b @param {any} [d] */(a: any, b: any, c?: boolean, d?: any): void;
    registerOwned(a: any, b: any, c: any, d?: boolean, e?: () => boolean): void;
    observe(a: any): void;
    schedule(): void;
    order(a: any): any[] | null;
    refresh(): void;
    unregister(a: any): void;
    release(a: any): void;
}
declare class Analytics {
    config: {
        measurementId: string;
        enabled: boolean;
        allowDevelopment: boolean;
        debug: boolean;
        sendPlayerIds: boolean;
        consent: {
            controllerName: string;
            contactEmail: string;
            privacyUrl: string;
        };
    };
    loaded: boolean;
    started: boolean;
    consent: boolean;
    script: HTMLElement | HTMLScriptElement | null;
    queue: any[];
    pending: boolean;
    heartbeat: number | null;
    paused: boolean;
    disabled: "" | boolean;
    context: {
        page_location: string;
        page_referrer: string;
        page_title: string;
    };
    tracker: AnalyticsTracker;
    consentManager: any;
    gtag: any;
    constructor(a?: {
        measurementId: string;
        enabled: boolean;
        allowDevelopment: boolean;
        debug: boolean;
        sendPlayerIds: boolean;
        consent: {
            controllerName: string;
            contactEmail: string;
            privacyUrl: string;
        };
    });
    getTracker(): AnalyticsTracker;
    stopHeartbeat(): void;
    updateHeartbeat(): void;
    start(): void;
    setConsent(a: any): void;
    clearCookies(): void;
    useInstalledTag(): boolean;
    load(): void;
    enqueue(a: any, b?: boolean): void;
    schedule(): void;
    flush(a?: boolean): void;
    event /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    user(a: any): void;
}
declare var servicebase: {};
declare class ServiceBase {
    xhrGet /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    xhrPost(a: any, b: any, c?: boolean, d?: number): Promise<any>;
    xhrError /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
}
declare namespace ServiceBase {
    var API_URL: string;
}
declare function getDomain(a: any): string;
declare const parsedUrl: URL, apiLocal: boolean, apiConfig: any, apiDomain: any;
declare var achievementapi: {};
declare class AchievementAPI extends ServiceBase {
    static catalog(): Promise<any>;
    static account(a: any): Promise<any>;
    static own(): Promise<any>;
    static highlights(): Promise<any>;
    static next(): Promise<any>;
    static unseen(): Promise<any>;
    static markSeen(a?: any): Promise<any>;
    static post(a: any, b?: {}): Promise<any>;
}
declare namespace AchievementAPI {
    var catalogRequest: any;
}
declare var userservice: {};
declare class UserService extends ServiceBase {
    getMaps(a: any): Promise<any>;
    constructor();
    postProcessTicket /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    getRanking(): Promise<any>;
    getDailyRanking(): Promise<any>;
    getAvatars(a: any): Promise<any>;
    getRankingType /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    getWeaponRanking(): Promise<any>;
    getWeaponRankingType(a: any): Promise<any>;
    getGuestCredentials(a: any): Promise<any>;
    getCredentials(a: any): Promise<any>;
    getProfile(a: any): Promise<any>;
    getUserProfile /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    getUserProfileByName /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    getUserSearch(a: any): Promise<any>;
    getUserWeaponStats(a: any): Promise<any>;
    getChallenge(): Promise<any>;
    getCustomization(a: any): Promise<any>;
    getCustomizationCatalog(): Promise<any>;
    getFriends(a: any): Promise<any>;
    getMessages(a: any): Promise<any>;
    getCurrency(a: any): Promise<any>;
    getSettings(a: any): Promise<any>;
    getInvitations(a: any): Promise<any>;
    getInvitees(a: any): Promise<any>;
    getRewardsAvailable(a: any): Promise<any>;
    getRewards(a: any): Promise<any>;
    getLastResult /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    getMatchHistory(a: any): Promise<any>;
    postClaimShopReward(a: any): Promise<any>;
    postClaimRewards(a: any): Promise<any>;
    postLogin /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postAutoRegister(): Promise<any>;
    postRegister /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    postSettings /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postRecovery /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    postRenewPassword /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    getEmailConnection(a: any): Promise<any>;
    postConnectEmail /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postDeactivateAccount /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postCustomization /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postAutogenRename /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    postFriendInvite /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postAcceptFriend /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postDeclineFriend /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postUnfriend /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postPurchase /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    postUsername /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    postFriendGold /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    postCreateGame(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k?: number, l?: any[]): Promise<any>;
    postSocial /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
}
declare var serverservice: {};
declare class ServerService extends ServiceBase {
    constructor();
    getNews(a?: number, b?: number): Promise<any>;
    getServers(): Promise<any>;
    getCatalog(a: any): Promise<any>;
    getGames(): Promise<any>;
    getMaps(): Promise<any>;
    getItemDrops(): Promise<any>;
    generateMapImage(a: any): Promise<any>;
    postFeedback /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
}
declare var clanservice: {};
declare class ClanService extends ServiceBase {
    constructor();
    getClanByClanId(a: any): Promise<any>;
    getClanByAccountId(a: any): Promise<any>;
    getClanList(): Promise<any>;
    getClanSearch(a: any): Promise<any>;
    getClanMembers(a: any): Promise<any>;
    getClanInvitations(a: any): Promise<any>;
    postCreate /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postLeaveMember(a: any): Promise<any>;
    postInviteMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postAcceptMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postDeclineMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postRemoveMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postPromoteMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postDemoteMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    getLeaderTransfer(a: any): Promise<any>;
    postRequestLeaderTransfer /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    postAcceptLeaderTransfer(a: any): Promise<any>;
    postDeclineLeaderTransfer(a: any): Promise<any>;
    postCancelLeaderTransfer(a: any): Promise<any>;
    postBanner /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
}
declare var apiclient: {};
declare class APIClient {
    static payment(a: any, b?: {}): Promise<any>;
    static getNews(a?: number, b?: number): Promise<any>;
    static getRecording(a: any): Promise<Uint8Array<any>>;
    static getServers(): Promise<any>;
    static getGames(): Promise<any>;
    static getMaps(): Promise<any>;
    static getItemDrops(): Promise<any>;
    static generateMapImage(a: any): Promise<any>;
    static postFeedback /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    static getUserMaps(a: any): Promise<any>;
    static mapPublication(a: any, b?: {}): Promise<any>;
    static getPublicMaps(a?: {}): Promise<any>;
    static gearPublication(a: any, b?: {}): Promise<any>;
    static getUserGear(a: any): Promise<any>;
    static getPrivateGearImage /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static processTicket /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static getRanking(): Promise<any>;
    static getDailyRanking(): Promise<any>;
    static getAvatars(a: any): Promise<any>;
    static getRankingType /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static getWeaponRanking(): Promise<any>;
    static getWeaponRankingType(a: any): Promise<any>;
    static getGuestCredentials(a: any): Promise<any>;
    static getCredentials(a: any): Promise<any>;
    static getProfile(a: any): Promise<any>;
    static getUserProfile /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static getUserProfileByName /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static getUserSearch(a: any): Promise<any>;
    static getUserWeaponStats(a: any): Promise<any>;
    static getChallenge(): Promise<any>;
    static getFriends(a: any): Promise<any>;
    static getMessages(a: any): Promise<any>;
    static chatSafety(a: any, b: any, c?: any): Promise<any>;
    static getChatRules(a?: any): Promise<any>;
    static postChatRulesAcknowledgement /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static getCurrency(a: any): Promise<any>;
    static getSettings(a: any): Promise<any>;
    static getInvitations(a: any): Promise<any>;
    static getInvitees(a: any): Promise<any>;
    static getRewardsAvailable(a: any): Promise<any>;
    static getRewards(a: any): Promise<any>;
    static getLastResult /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static getMatchHistory(a: any): Promise<any>;
    static postClaimShopReward(a: any): Promise<any>;
    static postClaimRewards(a: any): Promise<any>;
    static postLogin /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postAutoRegistration(): Promise<any>;
    static postRegistration /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    static postSettings /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postRecovery /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    static postCustomization /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postAutogenRename /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    static renewPassword /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    static deactivateAccount /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static getEmailConnection(a: any): Promise<any>;
    static postConnectEmail /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static getCustomization(a: any): Promise<any>;
    static getCustomizationCatalog(): Promise<any>;
    static postInviteFriend /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postAcceptFriend /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postDeclineFriend /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postUnfriend /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postPurchase /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    static postUsername /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    static postFriendGold /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    static postCreateGame(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k?: number, l?: any[]): Promise<any>;
    static postSocial /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
    static getClanByClanId(a: any): Promise<any>;
    static getClanByAccountId(a: any): Promise<any>;
    static getClanList(): Promise<any>;
    static getClanSearch(a: any): Promise<any>;
    static getClanMembers(a: any): Promise<any>;
    static getClanInvitations(a: any): Promise<any>;
    static postCreateClan /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postLeaveMember(a: any): Promise<any>;
    static postInviteMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postAcceptInviteMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postDeclineInviteMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postRemoveMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postPromoteMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postDemoteMember /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static getClanLeaderTransfer(a: any): Promise<any>;
    static postRequestClanLeaderTransfer /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    static postAcceptClanLeaderTransfer(a: any): Promise<any>;
    static postDeclineClanLeaderTransfer(a: any): Promise<any>;
    static postCancelClanLeaderTransfer(a: any): Promise<any>;
    static postBanner /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
}
declare namespace APIClient {
    var ChallengeURL: string;
}
declare var tournamentapi: {};
declare class TournamentAPI extends ServiceBase {
    static get(a: any): Promise<any>;
    static post(a: any, b?: {}): Promise<any>;
    static time(a: any): number;
    static now(): number;
    static syncClock /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static date(a: any): any;
    static countdown(a: any): string;
    static region(a: any): any;
}
declare namespace TournamentAPI {
    var clockOffset: number;
}
declare var textcache: {};
declare class TextCache {
}
declare namespace TextCache {
    export var PrefixCount: number;
    var _a: {};
    export { _a as Cache };
    export var Entries: WeakMap<WeakKey, any>;
    export var Idle: Map<any, any>;
    export var MAX_IDLE_TEXTURES: number;
    export var Renderer: any;
    export var GetUniquePrefix: () => string;
    export var UpdateText: (a: any, b?: any, c?: any, d?: any) => void;
    export var GetKeyForStyle: (a: any) => string;
    export var GetText: (a: any, b: any, c?: any, d?: boolean) => any;
    export var GetKey: (a: any, b?: any, c?: any) => string;
    export var GetTexture: (a: any, b?: any, c?: any) => any;
    export var RetainTexture: (a: any) => void;
    export var ReleaseTexture: (a: any) => void;
    export var Trim: () => void;
    export var Preloads: Map<any, any>;
    export var Pending: any[];
    export var PendingIndex: number;
    export var PRELOAD_BUDGET_MS: number;
    export var Preload: (a: any, b: any, c: any, d?: any) => void;
    export var ReleasePreload: (a: any, b: any, c: any, d?: any) => void;
    export var ReleasePreloads: (a: any) => void;
    export var DropHold: (a: any) => void;
    export var DrawPending: (a?: number) => void;
    export var WarmStyle: (a: any, b?: any, c?: any) => void;
    export var ReleaseTree: (a: any) => void;
    export var GetTextSprite: (a: any) => any;
}
declare class CachedTextSprite extends PIXI.Sprite {
    get texture(): PIXI.Texture<PIXI.TextureSource<any>>;
    set texture(a: PIXI.Texture<PIXI.TextureSource<any>>);
    destroy(a?: boolean): void;
}
declare var smoothgraphics: {};
declare class SmoothGraphics extends PIXI.Container {
    shape: PIXI.Graphics;
    view: PIXI.Sprite;
    seenResolution: number;
    targetResolution: number;
    bakedResolution: number;
    dirty: boolean;
    registered: boolean;
    constructor();
    get context(): PIXI.GraphicsContext;
    invalidate(): void;
    register(): void;
    unregister(): void;
    onAttachedRender(): void;
    static updateAll /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static release(a: any): void;
    shownUnder(a: any): boolean | null;
    updateBake(a: any): void;
    bake /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    createBakeSource(): PIXI.Graphics;
    showShape(): void;
    releaseTexture(a: any): void;
    destroy(a: any): void;
}
declare namespace SmoothGraphics {
    var PADDING: number;
    var instances: Set<any>;
    var MAX_RESOLUTION: number;
    var MAX_PIXELS: number;
}
declare var sessionoverlay: {};
declare class SessionOverlay {
    static show(a: any): void;
    static hide(): void;
    static block(a: any): void;
}
declare namespace SessionOverlay {
    var active: any;
    var TIMEOUT: number;
}
declare var inputdevice: {};
declare class InputDevice {
    static safeAreaProbe: HTMLDivElement | undefined;
    static detect(a?: Navigator, b?: (c: any) => boolean): boolean;
    static usesTouch(a: any): boolean;
    static touchEnabled(a: any): boolean;
    static vibrate(a: any): void;
    static safeArea(): {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
}
declare var shutdownnotice: {};
declare class ShutdownNotice {
    timer: number | null;
    element: any;
    farewell: {
        text: any;
        color: null;
        until: any;
    } | null;
    active: {
        message: string;
        restart: boolean;
        deadline: number;
        since: number;
    } | null;
    drawn: any;
    constructor();
    receive(a: any, b?: number): void;
    disconnected(a?: number): void;
    say /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static text /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    static isShown /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    refresh(a?: number): void;
    draw /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace ShutdownNotice {
    export var COLOR: number;
    export var CLEAR_COLOR: number;
    export var ARRIVAL_MS: number;
    export var REMINDERS: number[];
    export var REMINDER_SECONDS: number;
    var _b: string;
    export { _b as CSS };
}
declare var typography: {};
declare var Typography: {
    Display: string[];
    Text: string[];
    DisplayNumbers: string[];
    TextNumbers: string[];
    Faces: {
        family: string;
        file: string;
        weight: string;
        style: string;
    }[];
    VERSION: number;
    UNIT: number;
    PAGE_UNIT: number;
    PROFILE_UNIT: number;
    SCREEN_UNIT: number;
    CONSOLE_UNIT: number;
    SOCIAL_UNIT: number;
    PANEL_UNIT: number;
    WORLD_UNIT: number;
    LABEL_SCALE: number;
    LEADING: number;
    COMPACT_LEADING: number;
    style(a: any, b?: any, c?: number): number;
    size(a: any, b?: number): number;
    cssFamily(a: any): string;
    font(a: any, b: any, c?: number): string;
    glyphDrop(a: any): 0.015 | 0.055;
    capHeight(a: any): 0.7 | 0.73;
    isDisplay(a: any): boolean;
    load(a: any): Promise<void>;
    chatLine(a: any, b?: any, c?: any): string;
    literal(a: any): string;
};
declare var chatsafety: {};
declare class ChatSafety {
    static load(): Promise<any>;
    static accountId(): number | null;
    static hasAccepted(): any;
    static mustAccept(): boolean;
    static onSignedIn(a?: boolean): Promise<void>;
    static hold(a: any): number;
    static take(a: any): any;
    static openRules(a?: boolean): any;
    static showRules(a: any): void;
    static accept /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): Promise<void>;
    static openReport /** @param {any} a @param {any} [b] */(a: any, b?: any): ChatDialog;
    static requestReport /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<any>;
}
declare namespace ChatSafety {
    var state: any;
    var guestVersion: any;
    var lastRef: number;
    var drafts: Map<any, any>;
    var MAX_DRAFTS: number;
    var MAX_INFO: number;
    var REPORT_TIMEOUT: number;
    var REPORT_FAILED: string;
    var PRIVACY_URL: string;
    var CODE_RULES: string;
    var CATEGORIES: string[][];
}
declare class ChatDialog {
    root: any;
    card: any;
    title: any;
    body: any;
    status: any;
    actions: any;
    constructor(a: any);
    static element(a: any, b?: string, c?: any): any;
    isOpen(): boolean;
    setTitle(a: any): void;
    setBody(...a: any[]): void;
    setStatus(a: any, b?: boolean): void;
    setActions(a: any): any;
    onKey(a: any): void;
    close(): void;
    static addStyle(): void;
}
declare namespace ChatDialog {
    var active: any;
    var STYLE: string;
}
declare var eventdispatcher: {};
declare class EventDispatcher {
    _listeners: {};
    addListener: (a: any, b?: any) => void;
    removeListener: (a: any, b?: any) => void;
    dispatchEvent: (a: any) => void;
    hasListener: (a: any, b?: any) => boolean;
    constructor();
}
declare var staticmapcache: {};
declare class StaticMapCache {
    memory: Map<any, any>;
    memoryBytes: number;
    storageDisabled: boolean;
    constructor();
    remember /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    lookup(a: any): Promise<any>;
    static digest(a: any): Promise<string | null>;
    persist /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any> | undefined;
    transaction(a: any): Promise<any>;
}
declare namespace StaticMapCache {
    var BUDGET: number;
    var STORAGE_TIMEOUT_MS: number;
}
declare var client: {};
declare class Client extends EventDispatcher {
    pinger: number | null;
    socket: WebSocket | null;
    roundTripTime: number;
    connectionFailureNotified: boolean;
    registered: boolean;
    disconnectNotified: boolean;
    serverSwitch: boolean;
    onCloseForImmediateReconnect: any;
    server: {
        id: string;
        uid: string;
        name: string;
        domain: string;
        title: string;
        address: string;
        port: string;
        secure: string;
        region: string;
        status: string;
        players: string;
        games: string;
        modes: {
            deathmatch: string;
            teamDeathmatch: string;
            captureTheFlag: string;
            dodgeball: string;
        };
    };
    connectionTimeout: number | null;
    allowNextAttempt: boolean;
    echoNonce: number;
    echoes: Map<any, any>;
    rttSamples: any[];
    pendingInput: any[];
    inputFlushTimer: number | null;
    mapOffer: {
        hash: any;
        offer: any;
    } | null | undefined;
    jitter: number | undefined;
    mapCache: StaticMapCache | undefined;
    constructor();
    setServer(a: any): void;
    connect(): void;
    disconnect(a?: boolean): void;
    onOpen /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onError(a: any): void;
    onMessage(a: any): void;
    onMapMessage(a: any): void;
    lookupMap(a: any): Promise<void>;
    receiveMap /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<void>;
    replyToMap /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static decodeCachedMap(a: any): {
        data: {
            t: string;
            d: any;
        };
        type: string;
    };
    discardPendingInput(a?: boolean): void;
    onClose(a: any): void;
    emit(a: any): void;
    scheduleInputFlush(): void;
    flushPendingInput(): void;
    isConnected(): boolean;
    onEchoResponse(a: any): void;

    mapID: any;}
declare namespace Client {
    var MAX_BUFFERED_INPUT_BYTES: number;
    var ECHO_INTERVAL_MS: number;
    var RTT_WINDOW: number;
    var compress: (a: any) => Uint8Array<ArrayBuffer>;
    var decompress: (a: any) => {
        data: {
            t: string;
            d: any;
        };
        type: string;
    };
    var unpackGameData: (a: any) => {
        t: string;
        d: any;
    };
    var SendBuffer: Uint8Array<ArrayBuffer>;
    var Decoder: TextDecoder;
    var Encoder: TextEncoder;
    var INPUT_MARKER: number;
    var INPUT_VERSION: number;
    var INPUT_PREDICTION_VERSION: number;
    var INPUT_PACKET_BYTES: number;
    var InputBuffer: Uint8Array<ArrayBuffer>;
    var InputView: DataView<ArrayBuffer>;
    var INPUT_SHOT_VERSION: number;
    var ShotInputSupported: boolean;
    var ShotInputBuffer: Uint8Array<ArrayBuffer>;
    var ShotInputView: DataView<ArrayBuffer>;
    var CONNECT: string;
    var DISCONNECT: string;
    var AUTH_FAILED: string;
    var SERVER_FULL: string;
    var CONNECTION_ERROR: string;
    var CODE_AUTH_FAILED: number;
    var CODE_MAX_CLIENTS: number;
    var CODE_DUPLICATE_CLIENT: number;
    var CODE_BANNED: number;
    var CODE_STATE_UNAVAILABLE: number;
    var CODE_IP_LIMIT: number;
    var CODE_GUEST_LIMIT: number;
    var CODE_GUESTS_DISABLED: number;
    var CODE_TRY_AGAIN: number;
    var CODE_GUEST_CAPACITY: number;
    var CODE_GUEST_EVICTED: number;
    var CODE_SHUTDOWN: number;
    var ADMISSION_MESSAGES: {
        [Client.CODE_IP_LIMIT]: string[];
        [Client.CODE_GUEST_LIMIT]: string[];
        [Client.CODE_GUESTS_DISABLED]: string[];
        [Client.CODE_TRY_AGAIN]: string[];
        [Client.CODE_GUEST_CAPACITY]: string[];
        [Client.CODE_GUEST_EVICTED]: string[];
        [Client.CODE_SHUTDOWN]: string[];
    };
    var getConnectionUrl: (a: any) => string;
    var measurePing: (a: any, b?: number) => Promise<number | null>;
    var pingCount: number;
    var PING_TIMEOUT_MS: number;
    var DefaultServer: {
        id: string;
        uid: string;
        name: string;
        domain: string;
        title: string;
        address: string;
        port: string;
        secure: string;
        region: string;
        status: string;
        players: string;
        games: string;
        modes: {
            deathmatch: string;
            teamDeathmatch: string;
            captureTheFlag: string;
            dodgeball: string;
        };
    };
}
declare var inputstate: {};
declare class InputState {
    oldB: number;
    b2: number;
    b1: number;
    changed: boolean;
    Q: number;
    R: number;
    F: number;
    X: number;
    E: number;
    D: number;
    S: number;
    A: number;
    W: number;
    RM: number;
    LM: number;
    flagActive: boolean;
    flagHeldKeys: any;
    cursor: number;
    $: number;
    _: number;
    horizontalHeld: {
        A: number;
        D: number;
    };
    mouseHeld: any;
    physicalHeld: any;
    touchHeld: any;
    mapping: {} | undefined;
    flagBindingKeys: string[] | undefined;
    constructor();
    reset(): void;
    update /** @param {any} a @param {any} [b] */(a: any, b?: any): "FLAG" | boolean;
    updateTouch /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    setControl /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    setBindings(a: any): {};
    isBound(a: any): boolean;
    updateFlagBinding /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    updateHorizontal /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    updateFacing(a: any): void;
    updateBytes(a: any): void;
}
declare namespace InputState {
    var CURSOR_BIT: number;
    var GetMappedCharacter: (a: any, b?: any) => any;
    var InvertMapping: (a: any) => {};
    var ParseBindingKeys: (a: any) => string[];
    var DefaultBindings: {
        QWERTY: {
            ctrl_jump: string;
            ctrl_move_left: string;
            ctrl_move_right: string;
            ctrl_crouch: string;
            ctrl_prone: string;
            ctrl_fire: string;
            ctrl_fly: string;
            ctrl_reload: string;
            ctrl_throw: string;
            ctrl_drop: string;
            ctrl_swap: string;
            ctrl_flag: string;
            ctrl_chat: string;
            ctrl_team_chat: string;
            ctrl_help: string;
            ctrl_weapon: string;
            ctrl_leader: string;
        };
        AZERTY: {
            ctrl_jump: string;
            ctrl_move_left: string;
            ctrl_move_right: string;
            ctrl_crouch: string;
            ctrl_prone: string;
            ctrl_fire: string;
            ctrl_fly: string;
            ctrl_reload: string;
            ctrl_throw: string;
            ctrl_drop: string;
            ctrl_swap: string;
            ctrl_flag: string;
            ctrl_chat: string;
            ctrl_team_chat: string;
            ctrl_help: string;
            ctrl_weapon: string;
            ctrl_leader: string;
        };
    };
    var MouseButtons: string[];
    var IsMouseButton: (a: any) => boolean;
    var KeyNames: {
        LM: string;
        MM: string;
        RM: string;
        M4: string;
        M5: string;
        SPC: string;
        SHT: string;
        CTL: string;
        ALT: string;
        LFT: string;
        RGT: string;
        UP: string;
        DWN: string;
    };
    var FormatBinding: (a: any) => any;
}
declare var registry: {};
declare class Registry {
    settings: any;
    constructor();
    store /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    retrieve(a: any): any;
    remove(a: any): void;
}
declare namespace Registry {
    var GetLocalStorageItem: (a: any, b?: boolean) => any;
    var SetLocalStorageItem: (a: any, b: any, c?: boolean) => void;
    var RemoveStorageItem: (a: any) => void;
    var Version: string;
    var Key: {
        MASTER: string;
        SETTINGS: string;
        CREDENTIAL: string;
        AUTOGEN: string;
    };
    var DefaultSettings: {
        controls: {
            keyBindings: {
                ctrl_jump: string;
                ctrl_move_left: string;
                ctrl_move_right: string;
                ctrl_crouch: string;
                ctrl_prone: string;
                ctrl_fire: string;
                ctrl_fly: string;
                ctrl_reload: string;
                ctrl_throw: string;
                ctrl_drop: string;
                ctrl_swap: string;
                ctrl_flag: string;
                ctrl_chat: string;
                ctrl_team_chat: string;
                ctrl_help: string;
                ctrl_weapon: string;
                ctrl_leader: string;
            };
            touchMode: string;
            touchLayout: string;
            touchLeftHanded: boolean;
            touchAimFire: boolean;
            touchFlyRing: boolean;
            touchClawAimFire: boolean;
            touchClawFlyRing: boolean;
            touchCustom: {};
            touchHaptics: boolean;
            touchSize: number;
            touchOpacity: number;
        };
        graphics: {
            reticleLine: boolean;
            aa: boolean;
            fxaa: boolean;
            shockwaveFx: boolean;
            performanceMode: boolean;
            webglFallback: boolean;
            hideOverlayButtons: boolean;
            hideHud: boolean;
            hideStatusBar: boolean;
            hideStatusBarResizeButton: boolean;
            hideThrowIndicator: boolean;
            showPingAndFps: boolean;
            chatLines: number;
            chatOpacity: number;
            chatTextSize: number;
            resolution: number;
        };
        sound: {
            enabled: boolean;
            ambientEnabled: boolean;
            deathSoundsEnabled: boolean;
            volume: number;
        };
    };
    var CloneDefaultSettings: () => any;
    var MergeSettings: (a: any) => any;
    var Instance: Registry;
}
declare var wintertheme: {};
declare class WinterTheme {
    static coverPanel(a: any, b: any, c?: number): void;
    static drawSnow /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static traceSnow /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    static createRandom(a: any): () => number;
    static placeHat(a: any): void;
    static getTextures(): any;

    static Textures: any;}
declare namespace WinterTheme {
    var CELL: number;
    var SNOW_STEP: number;
    var Colors: {
        snow: number;
        snowShade: number;
        ice: number;
        wire: number;
        lights: number[];
        backdrop: number;
    };
    var Hat: {
        x: number;
        y: number;
        width: number;
        rotation: number;
        anchorX: number;
        anchorY: number;
    };
}
declare class WinterSnowfall extends PIXI.ParticleContainer {
    eventMode: string;
    viewWidth: number;
    viewHeight: number;
    time: number;
    flakes: {
        visual: boolean;
        x: number;
        y: number;
        fall: number;
        wind: number;
        sway: number;
        swayRate: number;
        phase: number;
        spin: number;
    }[];
    constructor(a?: boolean);
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(a: any): void;
}
declare namespace WinterSnowfall {
    var BACKDROP: {
        desktop: number;
        mobile: number;
    };
    var FOREGROUND: {
        desktop: number;
        mobile: number;
    };
    var MARGIN: number;
}
declare class WinterLights extends PIXI.Container {
    eventMode: string;
    wire: PIXI.Graphics | SmoothGraphics;
    bulbs: any[];
    onRender: () => void;
    lightsWidth: any;
    constructor();
    layout(a: any): void;
    glow(a: any): void;
}
declare namespace WinterLights {
    var SPAN: number;
    var PER_SPAN: number;
    var SAG: number;
    var BULB_HEIGHT: number;
    var GLOW_SIZE: number;
}
declare var menupanelviewport: {};
declare class MenuPanelViewport extends PIXI.Container {
    content: any;
    panel: any;
    sourcePosition: any;
    sourceScale: any;
    sourceWidth: any;
    sourceHeight: any;
    closeButton: any;
    closeParent: any;
    closePosition: any;
    closeScale: any;
    enabled: boolean;
    frame: any;
    frameAlpha: any;
    eventMode: string;
    viewWidth: any;
    viewHeight: any;
    frameLine: any;
    constructor(a: any, b: any, c?: any);
    restoreContentPosition(): void;
    setEnabled(a: any): void;
    layout(): void;
}
declare var feature: {};
declare class Feature extends PIXI.Graphics {
    hides: any[];
    menuViewport: MenuPanelViewport;
    container: PIXI.Container<PIXI.ContainerChild>;
    constructor();
    show(): void;
    hide(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(): void;
}
declare var gamemenu: {};
declare class GameMenu extends Feature {
    overlayButtons: PIXI.Container<PIXI.ContainerChild>;
    discButton: PIXI.Container<PIXI.ContainerChild>;
    helpButton: PIXI.Container<PIXI.ContainerChild>;
    minmax: PIXI.Container<PIXI.ContainerChild> | undefined;
    fullscreenIcon: PIXI.Graphics | undefined;
    syncFullscreen: (() => void) | undefined;
    constructor();
    createTopButton /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): PIXI.Container<PIXI.ContainerChild>;
    isFullscreen(): boolean;
    toggleFullscreen(): void;
    drawFullscreenIcon(): void;
    applyDisplaySettings(): void;
    show(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare var fontstyle: {};
declare var UITheme: any;
declare var FontStyle: any;
declare var lobbyicons: {};
declare class LobbyIcons {
    static create(a: any, b?: number, c?: number): any;
    static strokeFor(a: any): number;
    static crosshairRing /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static skull /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static biohazard /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static laurel(a: any): void;
}
declare namespace LobbyIcons {
    var LINE: number;
}
declare var navigationmenu: {};
declare class NavigationMenu {
    static build /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static layout(a: any): void;
    static items(a: any): ({
        key: string;
        icon: string;
        action: () => any;
        links?: undefined;
        group?: undefined;
    } | {
        key: string;
        icon: string;
        group: boolean;
        action: () => any;
        links: {
            id: string;
            text: string;
            action: () => any;
        }[];
    } | {
        key: string;
        icon: string;
        action: () => any;
        links: {
            id: string;
            text: string;
            action: () => any;
        }[];
        group?: undefined;
    } | {
        links?: undefined;
        key: string;
        icon: string;
        group: boolean;
        action: () => any;
    })[];
    static bindButton /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace NavigationMenu {
    var FEATURE_Y: number;
    var Layout: {
        x: number;
        width: number;
        height: any;
        padding: any;
        inset: any;
        step: any;
        groupGap: any;
    };
    var ButtonWidth: number;
    var ButtonHeight: any;
}
declare var guestmenu: {};
declare class GuestMenu extends Feature {
    mode: any;
    constructor();
    setMode(a: any, b?: any): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace GuestMenu {
    var MODE_NONE: string;
    var MODE_LOGIN: string;
    var MODE_REGISTER: string;
    var MODE_RANKING: string;
    var MODE_MEMBER: string;
    var MODE_CLAN: string;
    var MODE_SHOP: string;
    var MODE_PARTNER: string;
    var MODE_SETTINGS: string;
    var MODE_CONTENT: string;
    var MODE_HELP: string;
}
declare class GuestMenuButton extends PIXI.Container {
    interactiveChildren: boolean;
    interactive: boolean;
    hovered: boolean;
    active: boolean;
    rectWidth: number;
    rectHeight: any;
    hitArea: PIXI.Rectangle;
    cursor: string;
    constructor(a: any, b: any, c: any, d: null | undefined, e: any, f: any, g: any, h?: any[]);
    setActive(a?: boolean, b?: any): void;
    updateIconState(): void;
}
declare namespace GuestMenuButton {
    var BUTTON_PRESSED: string;
    var LINK_PRESSED: string;
}
declare var membermenu: {};
declare class MemberMenu extends Feature {
    mode: any;
    constructor();
    setMode(a: any, b?: any): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onLogout(): void;
}
declare namespace MemberMenu {
    var MODE_NONE: string;
    var MODE_RANKING: string;
    var MODE_SHOP: string;
    var MODE_MEMBER: string;
    var MODE_CLAN: string;
    var MODE_PROFILE: string;
    var MODE_SETTINGS: string;
    var MODE_CONTENT: string;
    var MODE_HELP: string;
    var MODE_ACCOUNT: string;
}
declare class MemberMenuButton extends PIXI.Container {
    interactiveChildren: boolean;
    interactive: boolean;
    hovered: boolean;
    active: boolean;
    rectWidth: number;
    rectHeight: any;
    hitArea: PIXI.Rectangle;
    cursor: string;
    constructor(a: any, b: any, c: any, d: null | undefined, e: any, f: any, g: any, h?: any[]);
    setActive(a?: boolean, b?: any): void;
    updateIconState(): void;
}
declare namespace MemberMenuButton {
    var BUTTON_PRESSED: string;
    var LINK_PRESSED: string;
}
declare var xpprogression: {};
declare class XPProgression {
    static levelFromXP(a: any): number;
    static badgeFromLevel(a: any): number;
}
declare namespace XPProgression {
    var MAX_LEVEL: number;
    var BADGE_COUNT: number;
    var LEVELS_PER_BADGE: number;
}
declare var util: {};
declare var Base62Charset: string[];
declare const Clamp: (a: any, b?: any, c?: any) => number, ToPrecision: (a: any, b?: any) => number, ShortAngle: (a: any, b?: any) => any, fastSplice: (a: any, b?: any) => void, numberWithPeriods: (a: any) => any, polyAreaTri: (a: any, b?: any, c?: any) => number, polyArea: (a: any) => number, polyCenter: (a: any) => {
    x: number;
    y: number;
}, polyCenterArr: (a: any) => {
    x: number;
    y: number;
}, polyRotateCopy: (a: any, b: any, c?: {
    x: number;
    y: number;
}) => any[], getDir: (a: any, b?: any, c?: any) => -1 | 1;
/** @param {any} a @param {any} [b] */ declare function fastAtan2(a: any, b?: any): number;
/** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] */ declare function Intersect(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any): boolean;
/** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */ declare function Intersect3(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): -1 | 0 | 1;
declare var polyBounds: (a: any, b?: any) => {
    x: number;
    y: number;
    width: number;
    height: number;
};
declare const uintToArr: (a: any, b?: any) => number[];
declare var dp: (a: any, b?: any) => number;
declare var perp: (a: any, b?: any) => {
    x: number;
    y: number;
};
declare const mag: (a: any) => number, norm: (a: any) => {
    x: number;
    y: number;
};
declare var project: (a: any, b?: any) => {
    x: number;
    y: number;
};
declare var RandomBrightColor: () => number;
declare var xorshift128_seed: (a: any) => void;
declare var xorshift128: (() => number) & {
    s: number[];
};
declare var Base62Encode: (a: any) => string;
declare var Base62Decode: (a: any) => number;
declare var setCookie: (a: any, b?: any, c?: any) => void;
declare var imgbutton: {};
declare class ImgButton extends PIXI.Container {
    type: string;
    enabled: boolean;
    interactive: boolean;
    cursor: string;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    icon: PIXI.Graphics;
    constructor(a?: string, b?: boolean);
    draw(a?: boolean): void;
    mobileSetup(): void;
    onMouseOver(): void;
    onMouseDown(): void;
    onMouseOut(): void;
    setEnabled(a: any): void;
}
declare namespace ImgButton {
    var TYPE_CLOSE: string;
    var TYPE_MINIMIZE: string;
    var CLICK: string;
}
declare var achievementbadge: {};
declare class AchievementBadge extends PIXI.Container {
    def: any;
    size: any;
    locked: boolean;
    eventMode: string;
    time: number;
    rays: PIXI.Sprite | undefined;
    base: PIXI.Sprite;
    sparkles: any[] | undefined;
    constructor(a: any, b: any, c?: boolean);
    update(a?: number): void;
    addWeapon(a: any): void;
    addImage(a: any): void;
    addMap(a: any): void;
    static tierName(a: any): string;
    static tierColor(a: any): number;
    static mapTexture(a: any): any;
    static texture(a: any, b?: boolean, c?: boolean): any;
    static gradient /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): any;
    static star(a: any, b: any, c: any, d: any, e: any, f: any, g?: number): void;
    static polygon(a: any, b: any, c: any, d: any, e: any, f?: number): void;
    static draw /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    static emblem(a: any, b: any, c: any, d: any, e: any, f: any, g?: string): void;
    static raysTexture(a: any): any;
    static sparkleTexture(): any;
}
declare namespace AchievementBadge {
    var CANVAS: number;
    var FACE_RADIUS: number;
    var Textures: Map<any, any>;
    var MapTextures: Map<any, any>;
    var Palettes: ({
        rim: string[];
        face: string[];
        accent: string;
        glow: null;
        ribbon: string[];
        plate: string[];
        labelText: string;
    } | {
        rim: string[];
        face: string[];
        accent: string;
        glow: string;
        ribbon: string[];
        plate: string[];
        labelText: string;
    })[];
    var LockedPalette: {
        rim: string[];
        face: string[];
        accent: string;
        glow: null;
        ribbon: string[];
        plate: string[];
        labelText: string;
    };
}
declare var achievementstab: {};
declare class AchievementsTab extends PIXI.Container {
    panelWidth: any;
    panelHeight: any;
    overlayBounds: PIXI.Rectangle;
    category: string;
    scroll: number;
    entries: any[];
    tiles: Map<any, any>;
    fresh: Set<any>;
    header: PIXI.Container<PIXI.ContainerChild>;
    chips: PIXI.Container<PIXI.ContainerChild>;
    grid: PIXI.Container<PIXI.ContainerChild>;
    gridMask: PIXI.Graphics;
    scrollTrack: PIXI.Graphics;
    scrollThumb: PIXI.Graphics;
    detail: PIXI.Container<PIXI.ContainerChild>;
    message: any;
    gridY: number;
    gridHeight: number;
    gridWidth: number;
    columns: number;
    tileWidth: number;
    tileHeight: number;
    eventMode: string;
    hitArea: PIXI.Rectangle;
    dragging: {
        y: number;
        scroll: number;
    } | null;
    account: any;
    version: any;
    summary: any;
    catalog: any;
    celebration: AchievementCelebration | null | undefined;
    constructor(a: any, b: any, c?: any);
    static text(a: any, b?: string, c?: any, d?: {}): any;
    static date(a: any): any;
    reset(a: any): void;
    load(a: any, b?: boolean, c?: any): Promise<void>;
    filtered(): any[];
    renderHeader(): void;
    contentHeight(): number;
    maxScroll(): number;
    thumbHeight(): number;
    scrollTo(a: any): void;
    clearTiles(): void;
    layout(a?: string): void;
    createTile(a: any): PIXI.Container<PIXI.ContainerChild>;
    showDetail /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    hideDetail(): void;
    celebrate(a: any): void;
    update(a?: number): void;
    endCelebration(): void;
    hide(): void;
}
declare namespace AchievementsTab {
    var reward: (a: any, b: any, c?: number) => PIXI.Container<PIXI.ContainerChild>;
    var REWARD_COLOR: number;
    var TILE_W: number;
    var TILE_H: number;
    var SCROLLBAR_SPACE: number;
    var GAP: number;
    var CATEGORIES: string[][];
    var CATEGORY_NAMES: any;
}
declare class AchievementCelebration extends PIXI.Container {
    onDone: any;
    time: number;
    eventMode: string;
    hitArea: PIXI.Rectangle;
    backdrop: PIXI.Graphics;
    title: any;
    items: any;
    revealEnd: any;
    hint: any;
    closing: number | undefined;
    constructor(a: any, b?: any, c?: any, d?: any);
    update(a?: number): void;
    finish(): void;
    static elastic(a: any): number;
}
declare var physicscontacts: {};
declare class PhysicsContacts {
    world: any;
    physics: any;
    callback: any;
    listener: any;
    mixing: boolean;
    pending: any[];
    transient: Set<any>;
    dispatching: boolean;
    constructor(a: any, b?: any);
    enableMaterialMixing(): void;
    mixRestitution /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): number;
    listen(a: any): void;
    listenMatch(a: any): void;
    enableFiltering(): void;
    resolve(a: any): any;
    begin /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    impact /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): void;
    end /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    remove(a: any): void;
    collect(): void;
    flush(): void;
    destroy(): void;
}
declare var physicsterrain: {};
declare class PhysicsTerrain {
    world: any;
    tiles: Set<any>;
    retained: boolean;
    dirty: boolean;
    sorted: any[] | null;
    cells: Map<any, any> | null;
    added: any[];
    removed: any[];
    isolated: Set<any>;
    constructor(a: any);
    add /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    remove(a: any): void;
    static covered /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): {
        start: number;
        end: number;
    } | null;
    static outline(a: any): any[];
    static end /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): {
        edge: any;
        side: null;
        x: null;
        y: null;
        cell: number;
    };
    static sameOutline /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    setOutline /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    reachedEnds(a: any): any[];
    vertex({ x: a, y: b, cell: c }: {
        cell: any;
        x: any;
        y: any;
    }): any;
    weld(a: any): void;
    static adjacent /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static compatible /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static local /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        x: number;
        y: number;
    };
    install(a: any): void;
    static compare /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    sortTiles(): any[];
    updateTiles(a: any): Set<any>;
    findNeighbors(a: any, b: any, c?: any): void;
    static byOrder(a: any): any[];
    static addAdjacent /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    rebuild(): void;
}
declare namespace PhysicsTerrain {
    var WELD: number;
    var CELL_ROW: number;
}
declare var physicsquery: {};
declare class PhysicsQuery {
    world: any;
    b: any;
    origin: any;
    translation: any;
    bounds: any;
    filter: any;
    lower: any;
    upper: any;
    vertices: any[];
    crossings: any[];
    hits: any[];
    hitPoint: {
        x: number;
        y: number;
    };
    hitNormal: {
        x: number;
        y: number;
    };
    reportRay: (c: any) => any;
    reportHit: (c: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any) => any;
    visitor: any;
    reportOverlap: (c: any) => boolean;
    limit: number | undefined;
    nested: PhysicsQuery | undefined;
    mask: any;
    category: any;
    visit: any;
    fixtures: any;
    x: any;
    y: any;
    dx: number | undefined;
    dy: number | undefined;
    pointTest: boolean | undefined;
    constructor(a: any, b?: any);
    reportFixtureHit /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): any;
    reportShape(a: any): boolean;
    checkVertex /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    reportFixture(a: any, b: any, c: any, d: any, e?: any, f?: any): any;
    reportVertices(): void;
    faceFraction /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): null;
    acquire /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    closest(): boolean;
    reportClosest /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    ray(a: any, b: any, c?: any, d?: number): void;
    overlap(a: any, b: any, c: any, d: any, e?: any): void;
    destroy(): void;
}
declare var physicsjoint: {};
declare class PhysicsJoint {
    physics: any;
    id: any;
    m_bodyA: any;
    m_bodyB: any;
    m_localAnchor1: {
        x: any;
        y: any;
    };
    m_localAnchor2: {
        x: any;
        y: any;
    };
    m_referenceAngle: any;
    m_lowerAngle: any;
    m_upperAngle: any;
    m_collideConnected: boolean;
    m_enableLimit: boolean;
    m_enableMotor: boolean;
    m_maxMotorTorque: any;
    m_motorSpeed: any;
    m_velocityIterationLimit: any;
    m_motorImpulse: any;
    _electricDeathLimits: any;
    _kneeRange: any;
    _kneeLimit: any;
    _kneeInRange: any;
    _proceduralTarget: any;
    m_prev: any;
    m_next: any;
    m_edgeA: any;
    m_edgeB: any;
    kind: any;
    world: any;
    motors: any;
    m_userData: any;
    static SPEED: any;
    static TORQUE: any;
    static MOTOR_ENABLED: any;
    static LIMIT_ENABLED: any;
    static LIMITS: any;
    static WAKE: any;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any);
    GetJointAngle(): any;
    SetUserData(a: any): void;
    GetBodyA(): any;
    GetBodyB(): any;
    GetAnchorA(): {
        x: any;
        y: any;
    };
    GetAnchorB(): {
        x: any;
        y: any;
    };
    anchor /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        x: any;
        y: any;
    };
    GetUserData(): any;
    GetLowerLimit(): any;
    GetUpperLimit(): any;
    IsLimitEnabled(): boolean;
    IsMotorEnabled(): boolean;
    GetMotorSpeed(): any;
    GetMotorTorque(): any;
    SetLimits(a?: number, b?: number): void;
    EnableLimit(a: any): void;
    EnableMotor(a: any): void;
    SetMaxMotorTorque(a: any): void;
    SetMotorSpeed(a: any): void;
    static awake(a: any): any;
}
declare var physicsimpacts: {};
declare class PhysicsImpacts {
    world: any;
    physics: any;
    rounds: Set<any>;
    actors: Set<any>;
    after: {};
    origin: any;
    travel: any;
    proxy: any;
    checkPath: (c: any) => -1 | 0;
    blocked: boolean;
    actorProxy: any;
    round: any;
    surface: any;
    constructor(a: any, b?: any);
    track(a: any): void;
    prepare(): void;
    discrete /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    continuous /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    trackRound /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    finish(a: any): void;
    bounceActor /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    bounce /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    reflect /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] @param {any} [l] @param {any} [m] @param {any} [n] @param {any} [p] @param {any} [q] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any, l?: any, m?: any, n?: any, p?: any, q?: any): void;
    destroy(): void;
}
declare var entitycategory: {};
declare const EntityCategory: {
    STATIC_WORLD: number;
    DYNAMIC_WORLD: number;
    OPEN_WORLD: number;
    BARRIER: number;
    AGENT: number;
    BULLET: number;
    LIMB: number;
    ITEM: number;
    LOCAL: number;
    ZONE: number;
    ENTITY: number;
    GRENADE: number;
    BRIDGE: number;
    PARTICLE: number;
    OBJECTIVE: number;
    THROWN: number;
    BOT: number;
    ITEM_BARRIER: number;
    BOT_BULLET: number;
    LOCAL2: number;
    PLASMA: number;
    THROWN_GRENADE: number;
}, MaskBits: {};
declare var actorshapes: {};
declare class ActorShapes {
    static definitions /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static build /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): {
        damping: number;
        parts: any[];
    };
    static attachLegacy /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): null;
}
declare namespace ActorShapes {
    var cache: any[];
}
declare var shapeoptions: {};
declare var ShapeOptions: {
    NONE: number;
    CIRCLE: number;
    RECTANGLE: number;
    ROUNDED_RECT: number;
    PLAYER: number;
    COMPOUND: number;
    PARTICLE: number;
    ZOMBIE: number;
};
declare var gameshape: {};
declare var GameShape: {
    BASE: number;
    CIRCLE: number;
    POLYGON: number;
    RECTANGLE: number;
};
declare var physicsconstants: {}, PC: {
    GRAVITY: {
        x: number;
        y: number;
    };
    PM_RATIO: number;
    TEMPO_SCALE: number;
};
declare var gamebodybuilder: {};
declare class GameBodyBuilder {
    static create(a: any, b: any, c: any, d?: boolean): any;
    static shapes /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
}
declare var physicsworld: {};
declare class PhysicsBatch {
    b: any;
    stride: any;
    run: any;
    ptr: number;
    capacity: number;
    count: number;
    view: Float64Array<any> | null | undefined;
    constructor(a: any, b?: any, c?: any);
    data(): Float64Array<any> | null | undefined;
    reserve(a: any): Float64Array<any> | null | undefined;
    append(): Float64Array<any> | null | undefined;
    body(a: any, b: any, c: any, d?: number, e?: number, f?: number): void;
    motor(a: any, b: any, c?: number, d?: number): void;
    flush(): void;
    destroy(): void;
}
declare class PhysicsWorld {
    id: any;
    substeps: number;
    motors: PhysicsBatch | null;
    bodyWrites: PhysicsBatch | null;
    manifoldBatch: PhysicsBatch | null;
    botRays: PhysicsBatch | null;
    overlapHits: PhysicsBatch | null;
    overlaps: PhysicsBatch | null;
    stepSeconds: number;
    scratch: any;
    queryFilter: any;
    entities: Map<any, any>;
    bodies: Map<any, any>;
    damped: Set<any>;
    stateBuffer: any;
    stateView: any;
    freeSlots: any[];
    slotCount: number;
    fullUpdate: boolean;
    shapes: Map<any, any>;
    contacts: PhysicsContacts;
    terrain: PhysicsTerrain;
    impacts: PhysicsImpacts | null;
    nextId: number;
    query: PhysicsQuery | undefined;
    state: Float64Array<any> | null | undefined;
    static initialize(a: any): any;
    constructor(a: any, b?: number, c?: boolean);
    createGameBody /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    configureActor /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    setAngularVelocity /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    createBody(a: any, b: any, c?: {}): any;
    addShape(a: any, b: any, c?: {}, d?: any): any;
    bodyRecord(a: any): any;
    setDamping(a: any, b: any, c: any, d: any, e?: any, f?: any): void;
    writeTransform /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    writeVelocity /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    applyForce(a: any, b: any, c: any, d: any, e?: any): void;
    setFriction /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setProneSupport /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    releaseGeometry(a: any): void;
    removeShape(a: any): void;
    setQueryOnly /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    destroyBody(a: any): void;
    setJointFrame /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    createJoint(a: any, b: any, c: any, d: any, e?: {}): any;
    createLocalJoint /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): null;
    destroyJoint(a: any): void;
    castClosest(a: any, b: any, c: any, d?: number, e?: number): boolean;
    acquireQuery(a: any, b: any, c: any, d?: boolean): any;
    castRay(a: any, b: any, c: any, d?: number, e?: number): void;
    queryAABB(a: any, b: any, c: any, d: any, e: any, f?: number, g?: number): void;
    appendOverlap /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    runOverlaps(a: any): any;
    applyDamping(a: any, b?: any): void;
    step(a: any): void;
    trackState(a: any): void;
    stateData(): any;
    readBuffered /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    scratchView(): Float64Array<any>;
    readState /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    static unpack /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): null;
    destroy(): void;

    static physics: any;
    static ready: any;}
declare namespace PhysicsWorld {
    var QUERY_BIT: number;
}
declare var physicsrig: {};
declare class PhysicsRig {
    parts: any[];
    world: PhysicsWorld | undefined;
    constructor(a: any);
    createGameBody(a: any): any;
    createLocalJoint /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): PhysicsJoint | null;
    bottom(a: any): number;
    releaseOnFloor /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    step(a: any): void;
    destroy(): void;
}
declare class PhysicsRigBody {
    handle: any;
    isRig: boolean;
    userData: string;
    position: {
        x: any;
        y: any;
    };
    angle: any;
    m_linearVelocity: {
        x: any;
        y: any;
    };
    m_angularVelocity: any;
    state: {};
    poseChanged: boolean | undefined;
    velocityChanged: boolean | undefined;
    spinChanged: boolean | undefined;
    constructor(a: any, b?: any);
    GetUserData(): string;
    GetPosition(): {
        x: any;
        y: any;
    };
    GetLinearVelocity(): {
        x: any;
        y: any;
    };
    GetAngle(): any;
    GetAngularVelocity(): any;
    IsAwake(): boolean;
    GetContactList(): null;
    SetPositionAndAngle /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    SetPosition(a: any): void;
    SetAngle(a: any): void;
    SetLinearVelocity(a: any): void;
    SetAngularVelocity(a: any): void;
    write(a: any): void;
    read(a: any): void;
}
declare var visualizer: {};
declare class Visualizer extends PIXI.Container {
    widthPx: any;
    heightPx: any;
    renderBackground: boolean;
    displayAura: boolean;
    team: string;
    facing: any;
    staticPose: any;
    defaultPose: any;
    backgroundTheme: any;
    previewWeaponAngle: number;
    flightReturnAnimationId: string;
    flightReturnFrames: number;
    customization: {};
    isHovered: boolean;
    primaryWeapon: string;
    secondaryWeapon: string;
    equippedWeaponType: any;
    profileWeaponsOnly: boolean;
    zombie: boolean;
    showBandana: boolean;
    previewScale: number;
    previewY: any;
    viewport: PIXI.Container<PIXI.ContainerChild>;
    viewportMask: PIXI.Graphics;
    backgroundShape: any;
    hitArea: PIXI.Rectangle;
    eventMode: string;
    interactiveChildren: boolean;
    interactive: boolean;
    menuRingInner: PIXI.Graphics;
    menuRingOuter: PIXI.Graphics;
    world: PhysicsRig | undefined;
    bodyFactory: any;
    canvas: Canvas | undefined;
    weaponAppearanceReady: Promise<boolean> | null | undefined;
    player: Player | Zombie | undefined;
    physicsPlayer: {
        body: any;
        ref: any;
    } | undefined;
    constructor(a: any, b: any, c?: boolean, d?: boolean, e?: boolean, f?: string, g?: {});
    resetScene(): void;
    clearCanvas(): void;
    generateCharacter(a?: {}, b?: boolean): void;
    randomizeWeapons(): void;
    setWeapons(a: any, b: any, c?: any, d?: boolean): void;
    setPreviewWeaponAngle(a?: number): void;
    getWeaponCustomizationTexture /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static getWeaponCustomizationKey /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    static getWeaponCustomization /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    static isProfileCustomization(a: any): boolean;
    static getProfileCustomization(a: any): any;
    static getProfileWeaponId /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static normalizeCustomizedWeaponId(a: any): any;
    static getCustomizedWeaponId /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static shouldDisplayWeapons(a: any): boolean;
    static resolveDisplayWeapons /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        primary: any;
        secondary: any;
    };
    pickRandom(a: any): any;
    getIdleAnimation(): any;
    getHoverAnimation(): any;
    hasWeaponPreview(a: any): any;
    getEquippedWeapon(): string | null;
    addWeaponHoldAnimation(a: any): any;
    getWeaponHoldAnimation(): string;
    getFlightAnimation(): string;
    getStaticAnimation(): any;
    setPose(a: any, b?: boolean): void;
    getFacingDir(): number;
    applyActiveAnimation(): void;
    beginFlightReturn(): boolean;
    createFlightReturnAnimation(): {
        frames: string;
        frequency: number;
        offsets: {
            x: number;
            y: number;
        }[];
        frameRepeat: boolean;
        motorSpeed: number;
        timeline: any;
    } | null;
    cancelFlightReturn(): void;
    removeFlightReturnAnimation(): void;
    updateFlightReturn(): void;
    createPhysicsPlayer(a: any): {
        body: any;
        ref: any;
    };
    syncBody /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    syncPlayerState(): void;
    layoutPreview(): void;
    getBodyPartPoint /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    destroy(a: any): void;
    initialize(): void;
    drawBackground(a?: boolean): void;
    applyCustomization(a: any): void;
    generateGradient(): void;
    hide(): void;
    show(): void;
    update(a?: number): void;
    settlePose(a?: number): void;
}
declare namespace Visualizer {
    var NextAnimationId: number;
    var CustomizationBodyParts: {
        hair: string;
        face: string;
        torso: string;
        belt: string;
        extra: string;
    };
    var FlightReturnFrameCount: number;
    var FlightReturnMotorSpeed: number;
}
declare var thumbnail: {};
declare class Thumbnail extends PIXI.Sprite {
    widthPx: any;
    heightPx: any;
    renderResolution: any;
    displayAura: boolean;
    customization: {};
    weaponStats: any[];
    thumbnailTexture: PIXI.RenderTexture;
    secondaryWeapon: any;
    primaryWeapon: any;
    defaultPose: any;
    facing: any;
    weaponAngle: any;
    settleFrames: number;
    needsTextureRefresh: boolean;
    interactive: boolean;
    interactiveChildren: boolean;
    eventMode: string;
    hitArea: PIXI.Rectangle;
    appearanceRequest: Promise<unknown[] | []> | null | undefined;
    constructor(a: any, b: any, c?: boolean, d?: boolean, e?: {});
    static getVisualizer /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    static update(a?: number): void;
    randomizeWeapons(): void;
    refreshTexture(a?: number, b?: number): void;
    applyCustomization(a: any, b?: any[]): void;
    setPose(a: any, b?: any): void;
    destroy(a: any): void;

    static visualizer: Visualizer;}
declare namespace Thumbnail {
    export var visualizerWidth: number;
    export var visualizerHeight: number;
    export var visualizerAura: boolean;
    export var visualizerPose: string;
    export var visualizerFacing: number;
    export var instances: any[];
}
declare var menuhighlights: {};
declare class MenuHighlights extends PIXI.Container {
    columnWidths: any;
    ownAt: number;
    publicAt: number;
    ownAccount: any;
    publicKey: any;
    loadingOwn: boolean;
    loadingPublic: boolean;
    badges: any[];
    avatars: any[];
    columns: PIXI.Container<PIXI.ContainerChild>[];
    recentLink: any;
    recentTimes: any[] | undefined;
    constructor(a: any);
    addHeader(a: any, b: any, c: any, d?: string, e?: any): any;
    static drawHeader /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    clearColumn(a: any): void;
    showMessage /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    refresh(a?: boolean): void;
    loadPublic(): Promise<void>;
    loadOwn(): Promise<void>;
    showTopPlayers(a: any): void;
    showRecent(a: any): void;
    updateRecentTimes(): void;
    showNext(a: any): void;
    createRow(a: any, b: any, c: any, d?: any): PIXI.Container<PIXI.ContainerChild>;
    static leaderBand(a: any): PIXI.Graphics;
    addRowDivider /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    addRowText(a: any, b: any, c: any, d: any, e: any, f?: number): void;
    createAvatar /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): PIXI.Container<PIXI.ContainerChild>;
    static renderHead /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        thumbnail: Thumbnail;
        frame: PIXI.Rectangle;
    };
    releaseAvatars(): void;
    releaseBadges(a: any): void;
    step(a: any): void;
    static text(a: any, b: any, c: any, d?: any): any;
    static makeLink /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static fit(a: any, b: any, c: any, d?: number): any;
    static fitLines /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any[];
    static measureStyle /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static ago(a: any): string;
}
declare namespace MenuHighlights {
    var HEADER_Y: any;
    var HEADER_LINE_Y: any;
    var ROWS_Y: any;
    var NEXT_Y: any;
    var ROW_HEIGHT: any;
    var ROW_LINES: any[];
    var AVATAR_SIZE: any;
    var DESCRIPTION_LINES: number;
    var NEXT_NAME_SIZE: any;
    var RANK_COLORS: number[];
    var PUBLIC_INTERVAL: number;
    var OWN_INTERVAL: number;
    var RETRY_INTERVAL: number;
    var AVATAR_RENDER: number;
    var AVATAR_CROP: number;
    var AVATAR_RESOLUTION: number;
    var AVATAR_HEAD_OFFSET: number;
    var measureStyles: {};
}
declare var profilestanding: {};
declare class ProfileStanding extends PIXI.Container {
    eventMode: string;
    avatar: any;
    w: any;
    h: any;
    filter: PIXI.ColorMatrixFilter | null;
    kind: string | null;
    time: number;
    beam: PIXI.Graphics | null;
    fogLayers: PIXI.Graphics[] | null;
    constructor(a: any, b?: any, c?: any);
    static kindOf(a: any): string | null;
    static formatDate(a: any): string;
    static formatMonth(a: any): string;
    static duration(a: any): string;
    set(a: any): string | null;
    clear(): void;
    update(a: any): void;
    grade /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    text(a: any, b: any, c: any, d?: any): any;
    drawBanned(a: any): void;
    drawLaurel(a: any): void;
    static drawRibbon(a: any, b: any, c: any, d?: number): void;
    drawDeceased(): void;
    drawDeactivated(a: any): void;
    drawMissing(a: any): void;
    drawLost(a: any): void;
}
declare namespace ProfileStanding {
    var DECEASED: string;
    var DEACTIVATED: string;
    var BANNED: string;
    var LOST: string;
    var MISSING: string;
    var MISSING_MONTHS: number;
    var LOST_MONTHS: number;
    var MONTH_NAMES: string[];
    var TITLE_FILLS: {
        deceased: string;
        deactivated: string;
        banned: string;
        lost: string;
        missing: string;
    };
}
declare var button: {};
declare class Button extends PIXI.Graphics {
    id: any;
    value: string;
    enabled: boolean;
    interactiveChildren: boolean;
    interactive: boolean;
    pressed: boolean;
    pointerId: any;
    clickInterval: any;
    hoverImage: PIXI.Sprite | null;
    image: PIXI.Sprite | null;
    clickTimeout: number | null;
    edge: PIXI.Graphics;
    text: any;
    themeTint: any;
    constructor(a: any, b?: any, c?: any, d?: any);
    setText /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    redraw(): void;
    draw(): void;
    withinClickInterval(): boolean;
    onMouseDown(a: any): void;
    onMouseUp(a: any): void;
    cancelPress(): void;
    onMouseOver(): void;
    onMouseOut(): void;
    disable(): void;
    enable(): void;
    setValue(a: any): void;
    setSize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setTint(a: any): void;
}
declare namespace Button {
    var TextCacheKey: string;
    var BUTTON_PRESSED: string;
    var BUTTON_RELEASED: string;
}
declare var profileactionbutton: {};
declare class ProfileActionButton extends PIXI.Container {
    id: any;
    buttonWidth: number;
    buttonHeight: number;
    enabled: boolean;
    selected: boolean;
    hovered: boolean;
    pressed: boolean;
    tintColor: any;
    interactive: boolean;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    label: PIXI.Text;
    primary: any;
    cursor: PIXI.Cursor | (string & {}) | undefined;
    pointerId: any;
    constructor(a: any, b?: number, c?: number, d?: number);
    setText(a: any): void;
    setTint(a: any): void;
    setPrimary(a: any): void;
    setSelected(a: any): void;
    layoutContent(): void;
    draw(): void;
    onMouseDown(a: any): void;
    onMouseUp(a: any): void;
    onMouseOver(): void;
    onMouseOut(): void;
    disable(): void;
    enable(): void;
}
declare namespace ProfileActionButton {
    var PROFILE_FONT_SIZE: number;
}
declare var controlsurface: {};
declare class ControlSurface extends PIXI.Container {
    surfaceWidth: any;
    surfaceHeight: any;
    radius: any;
    slant: any;
    states: any;
    decorate: any;
    eventMode: string;
    rest: any;
    over: any;
    constructor(a: any, b: any, c?: {});
    setState({ hovered: a, pressed: b, selected: c, disabled: d, }: {
        disabled?: boolean | undefined;
        hovered?: boolean | undefined;
        pressed?: boolean | undefined;
        selected?: boolean | undefined;
    }): void;
    setSurfaceSize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    paint /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare var lobbyactionbutton: {};
declare class LobbyActionButton extends ProfileActionButton {
    variant: any;
    slant: any;
    radius: any;
    cursor: string;
    background: any;
    menuIcon: any;
    lit: any;
    constructor(a: any, b: any, c: any, d: any, e: any, f: any, g?: {});
    setSize(a: any): void;
    layoutContent(): void;
    setLit(a: any): void;
    draw(): void;
    disable(): void;
    enable(): void;
    onMouseDown(a: any): void;
    onMouseUp(a: any): void;
}
declare var rankingmenu: {};
declare class RankingMenu extends Feature {
    lastRefresh: number;
    panelWidth: number;
    panelHeight: number;
    background: any;
    display: string;
    avatarGeneration: number;
    avatarData: Map<any, any>;
    avatarPending: Set<any>;
    avatarQueued: Set<any>;
    avatarTextures: Map<any, any>;
    renderQueue: any[];
    renderFrame: number;
    titleText: PIXI.Text;
    summaryText: any;
    closeButton: ImgButton;
    dailyTop: {
        container: PIXI.Container<PIXI.ContainerChild>;
        headers: any;
        list: number;
    };
    globalRanking: {
        container: PIXI.Container<PIXI.ContainerChild>;
        headers: any;
        list: number;
    };
    globalRankingContainer: PIXI.Container<PIXI.ContainerChild>;
    skillRanking: {
        container: PIXI.Container<PIXI.ContainerChild>;
        headers: any;
        list: number;
    };
    skillRankingContainer: PIXI.Container<PIXI.ContainerChild>;
    weaponStats: {
        container: PIXI.Container<PIXI.ContainerChild>;
        headers: any;
        list: number;
    };
    weaponStatsContainer: PIXI.Container<PIXI.ContainerChild>;
    weaponKills: Map<any, any>;
    weaponUsers: {
        container: PIXI.Container<PIXI.ContainerChild>;
        headers: any;
        list: number;
    };
    weaponTypeContainer: PIXI.Container<PIXI.ContainerChild>;
    achievers: {
        container: PIXI.Container<PIXI.ContainerChild>;
        headers: any;
        list: number;
    };
    zombieSurvivors: {
        container: PIXI.Container<PIXI.ContainerChild>;
        headers: any;
        list: number;
    };
    weaponTypeIcon: any;
    weaponUsersRequest: number | undefined;
    weaponTypeCard: PIXI.Graphics | undefined;
    weaponTypeBackButton: LobbyActionButton | undefined;
    weaponTypeLabel: any;
    weaponTypeSubtitle: any;
    weaponTypeTotalLabel: any;
    weaponTypeTotal: any;
    constructor();
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    createTab /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any[];
    createView(a: any, b?: number, c?: number): {
        container: PIXI.Container<PIXI.ContainerChild>;
        headers: any;
        list: number;
    };
    fillView /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    createWeaponCard(): void;
    views(): (string | {
        container: PIXI.Container<PIXI.ContainerChild>;
        headers: any;
        list: number;
    })[][];
    showView(a: any): void;
    show(): Promise<void>;
    fillWeaponStats(a: any): void;
    fillDailyTop(a: any): void;
    displayDailyTop(): void;
    displayGlobalRanking(): void;
    displaySkillRanking(): void;
    displayWeaponStats(): void;
    displayAchievers(): void;
    displayZombieSurvivors(): void;
    updateTabStates(): void;
    displayWeaponUsers(a: any): Promise<void>;
    layoutWeaponTypeHeader(a: any): void;
    updateAvatars(): void;
    loadAvatars(a: any): Promise<void>;
    queueRender(a: any): void;
    resetAvatars(): void;
}
declare namespace RankingMenu {
    var DAILY_TOP: string;
    var GLOBAL_RANKING: string;
    var SKILL_RANKING: string;
    var WEAPON_STATS: string;
    var WEAPON_USERS: string;
    var ACHIEVERS: string;
    var ZOMBIE_SURVIVORS: string;
    var SUMMARIES: {
        dailyTop: string;
        globalRanking: string;
        skillRanking: string;
        weaponStats: string;
        weaponUsers: string;
        achievers: string;
        zombieSurvivors: string;
    };
    var LAYOUT: {
        tabY: number;
        listX: number;
        listWidth: number;
        listTop: number;
        listBottom: number;
    };
    var TAB_WIDTH: number;
    var TAB_GAP: number;
    var ROW_HEIGHT: number;
    var ROW_GAP: number;
    var DAILY_ROW_HEIGHT: number;
    var DAILY_THUMBNAIL_SIZE: number;
    var DAILY_THUMBNAIL_RESOLUTION: number;
    var AVATAR_SIZE: number;
    var AVATAR_RESOLUTION: number;
    var AVATAR_BATCH: number;
    var RENDER_BUDGET_MS: number;
    var WEAPON_USERS_TOP: number;
    var WEAPON_CARD: {
        x: number;
        y: number;
        width: number;
        height: number;
        backWidth: number;
        plate: {
            x: number;
            width: number;
            height: number;
        };
    };
    var Columns: {
        place: number;
        medal: number;
        avatar: number;
        channels: number;
        level: number;
        title: number;
        value: number;
        tiers: number[];
        unlocked: number;
        zombieKills: number;
        weaponIcon: number;
        weaponName: number;
        weaponShare: number;
        weaponShareWidth: number;
        weaponKills: number;
        weaponChevron: number;
        weaponUserShare: number;
        weaponUserShareWidth: number;
        dailyThumbnail: number;
        dailyLevel: number;
        dailyBar: number;
        dailyBarWidth: number;
    };
    var setFailed: (a: any, b?: any) => void;
    var weaponTitle: (a: any) => any;
    var createWeaponIcon: (a: any, b?: any, c?: any, d?: any, e?: any) => any;
    var fitWeaponIcon: (a: any, b?: any, c?: any, d?: any, e?: any) => any;
    var formatShare: (a: any) => string;
    var addAvatar: (a: any, b?: any, c?: any, d?: any) => any;
    var avatarEntries: (a: any) => any;
    var drawGoneAvatar: (a: any) => PIXI.Graphics;
    var bakeAvatar: (a: any) => PIXI.RenderTexture;
    var bakeQueue: Promise<void>;
    var createPlaceBadge: (a: any, b?: any) => any;
}
declare class RankingRow extends PIXI.Container {
    index: any;
    accountId: any;
    rowWidth: number;
    rowHeight: number;
    middle: number;
    highlight: boolean;
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    rankText: any;
    nameText: any;
    valueText: any;
    share: {
        bar: PIXI.Graphics;
        label: any;
    } | undefined;
    constructor(a: any, b?: any, c?: number);
    paint(a: any): void;
    addMedal(a: any): any;
    addPlayer /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    addName /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    addCell(a: any, b: any, { right: c, color: d, role: e, fontSize: f, }?: {
        color?: any;
        fontSize?: number | undefined;
        right?: boolean | undefined;
        role?: string | undefined;
    }): any;
    addValue(a: any, b?: number): any;
    addChannels /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    addShareBar(a: any, b: any, c: any, d: any, e?: number): {
        bar: PIXI.Graphics;
        label: any;
    };
    addThumbnail(a: any): void;
    static daily /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): RankingRow;
    static experience /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    static skill /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    static achiever /** @param {any} a @param {any} [b] */(a: any, b?: any): RankingRow;
    static zombieSurvivor /** @param {any} a @param {any} [b] */(a: any, b?: any): RankingRow;
    static weaponUser(a: any, b: any, c?: number, d?: number): RankingRow;
    static weapon /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): null;
}
declare namespace RankingRow {
    var PLACE_COLORS: number[];
}
declare var profilestatgrid: {};
declare class ProfileStatGrid extends PIXI.Container {
    eventMode: string;
    gridWidth: any;
    gridHeight: any;
    level: {
        icon: null;
        spinner: null;
        iconSize: number;
        value: null;
        detail: any;
        rank: number;
        bar: PIXI.Graphics;
        barWidth: number;
        from: any;
        to: any;
        accent: null;
    };
    skill: {
        icon: null;
        spinner: null;
        iconSize: number;
        value: null;
        detail: any;
        rank: number;
        bar: PIXI.Graphics;
        barWidth: number;
        from: any;
        to: any;
        accent: null;
    };
    tileWidth: number;
    tiles: {};
    constructor(a: any, b?: any);
    static text(a: any, b: any, c: any, d?: any): any;
    static drawCard /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    createHero /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): {
        icon: null;
        spinner: null;
        iconSize: number;
        value: null;
        detail: any;
        rank: number;
        bar: PIXI.Graphics;
        barWidth: number;
        from: any;
        to: any;
        accent: null;
    };
    createTile /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    static format(a: any): any;
    setHero /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): void;
    setLoading(): void;
    setUnavailable(): void;
    setProfile(a: any): void;
    static fit /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static rank(a: any): string;
}
declare namespace ProfileStatGrid {
    var GAP: number;
    var TILES: string[][];
    var SKILL_THRESHOLDS: number[];
}
declare class ProfileSpinner extends PIXI.Container {
    eventMode: string;
    onRender: () => void;
    constructor(a: any, b?: number);
    static createPlaceholder /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Container<PIXI.ContainerChild>;
}
declare var clanui: {};
declare class ClanUI {
    static text(a: any, b: any, c?: any, d?: any, e?: number): any;
    static kicker(a: any, b?: any, c?: number): any;
    static centerY /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static card(a: any, b: any, c: any, d: any, e?: any): PIXI.Graphics;
    static fit /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static number(a: any): any;
    static rank(a: any): string;
    static average /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    static formatDate(a: any): string;
    static plural /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    static levelIcon /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Sprite;
    static skillIcon /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Sprite;
    static icon /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Sprite;
    static skillTitle(a: any): string;
    static roleBadge(a: any, b?: number): any;
    static pill(a: any, b: any, c: any, d?: any, e?: boolean): PIXI.Container<PIXI.ContainerChild>;
    static iconButton /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Container<PIXI.ContainerChild>;
    static parseCustomization(a: any): any;
}
declare namespace ClanUI {
    var MONTHS: string[];
    var LEVEL_ICON_ART: number;
    var ROLE_ORDER: {
        leader: number;
        captain: number;
        member: number;
    };
    var ROLES: {
        leader: {
            label: string;
            icon: string;
            color: number;
            text: number;
        };
        captain: {
            label: string;
            icon: string;
            color: number;
            text: number;
        };
        member: {
            label: string;
            icon: string;
            color: number;
            text: number;
        };
    };
    var NAME_MIN: number;
    var NAME_MAX: number;
    var NAME_CHARS: string;
    var CREATION_COST: number;
}
declare class ClanCrest extends PIXI.Container {
    eventMode: string;
    crestSize: any;
    crestWidth: number;
    shape: any;
    monogram: any;
    crestName: any;
    constructor(a: any);
    setName(a: any): void;
    placeMonogram(): void;
    static inkBounds /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        left: number;
        right: any;
        top: number;
        bottom: any;
    } | null;
    static hash(a: any): number;
    static initials(a: any): any;
    static path /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static draw(a: any, b: any, c: any, d?: boolean): void;
    static outline(): any;
    static clip(a: any): any[];
}
declare namespace ClanCrest {
    var MINOR_WORDS: Set<string>;
    var outlinePoints: any;
    var PATTERNS: number[][][];
    var WIDTH: number;
    var HEIGHT: number;
    var BLANK: number;
    var MONOGRAM_Y: number;
    var measureContext: any;
    var COLORS: number[];
}
declare class ClanScrollList extends PIXI.Container {
    trackWidth: number;
    thumbColor: any;
    listWidth: any;
    listHeight: any;
    rowHeight: any;
    spacing: any;
    rowWidth: number;
    offset: number;
    rows: any[];
    createRow: any;
    items: any;
    thumbHeight: number;
    firstRow: number;
    dragPointer: number | null;
    trackHovered: boolean;
    viewport: PIXI.Container<PIXI.ContainerChild>;
    content: PIXI.Container<PIXI.ContainerChild>;
    clip: PIXI.Graphics;
    message: any;
    track: PIXI.Graphics;
    thumb: PIXI.Graphics;
    dragOffset: number;
    constructor(a: any, b: any, c: any, d: any, e?: number, f?: number);
    contentHeight(): any;
    maxScroll(): number;
    setRows(a: any): void;
    setItems(a: any, b: any, c?: number): void;
    setMessage(a: any): void;
    reorder(a: any): void;
    scrollTo(a: any): void;
    drag(a: any): void;
    layoutRows(): void;
    buildRows /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    drawTrack(): void;
    static paintRow(a: any, b: any, c: any, d: any, e: any, f?: boolean): void;
}
declare namespace ClanScrollList {
    var SCROLL: string;
    var TRACK_WIDTH: number;
    var TRACK_GAP: number;
    var WHEEL_SCALE: number;
}
declare class ClanMemberList extends ClanScrollList {
    withActions: boolean;
    unit: number;
    columns: {
        avatar: number;
        name: number;
        level: number;
        skill: number;
        actions: number;
    };
    avatarKey: any;
    avatars: Map<any, any>;
    avatarPending: Set<any>;
    avatarFailed: Set<any>;
    avatarQueue: any[];
    avatarFrame: number;
    constructor(a: any, b: any, c?: boolean, d?: number, e?: number);
    createHeader(): PIXI.Container<PIXI.ContainerChild>;
    static sort(a: any): any[];
    setMembers(a: any, b?: {}): void;
    requestAvatars(): void;
    releaseAvatars(): void;
}
declare namespace ClanMemberList {
    var ACCESS: string;
    var ACTIONS: string;
    var ROW_HEIGHT: number;
    var ROW_GAP: number;
    var RENDER_BUDGET_MS: number;
}
declare class ClanMemberRow extends PIXI.Container {
    member: any;
    index: any;
    self: any;
    avatarReady: boolean;
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    avatarView: PIXI.Sprite;
    nameText: any;
    levelText: any;
    skillText: any;
    skillTitle: any;
    actionsButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any);
    setAvatar(a: any): void;
}
declare namespace ClanMemberRow {
    var ACCESS: string;
    var ACTIONS: string;
}
declare var memberbrowsermenu: {};
declare class MemberBrowserMenu extends Feature {
    mode: string;
    shown: boolean;
    searchValue: string;
    searchTimeout: number | null;
    searchRequest: number;
    searchState: string;
    users: any[];
    limitReached: boolean;
    friendsLoaded: number;
    friendsRequest: number;
    friendsData: any;
    friendIds: Set<any>;
    friendsAccount: string | null;
    avatarGeneration: number;
    avatarData: Map<any, any>;
    avatarTextures: Map<any, any>;
    avatarPending: Set<any>;
    avatarQueued: Set<any>;
    avatarQueue: any[];
    avatarFrame: number;
    panelWidth: number;
    panelHeight: number;
    background: any;
    titleText: PIXI.Text;
    summaryText: any;
    closeButton: ImgButton;
    headerLine: PIXI.Graphics;
    searchField: InputField | undefined;
    searchIcon: any;
    searchPlaceholder: any;
    clearButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    clearIcon: any;
    overview: PIXI.Container<PIXI.ContainerChild> | undefined;
    recentHeading: PIXI.Container<PIXI.ContainerChild> | undefined;
    recentClear: PIXI.Container<PIXI.ContainerChild> | undefined;
    recentList: ClanScrollList | undefined;
    friendsHeading: PIXI.Container<PIXI.ContainerChild> | undefined;
    friendsStatus: any;
    friendsList: ClanScrollList | undefined;
    columnDivider: PIXI.Graphics | undefined;
    results: PIXI.Container<PIXI.ContainerChild> | undefined;
    resultHeaders: PIXI.Container<PIXI.ContainerChild> | undefined;
    resultsList: ClanScrollList | undefined;
    constructor();
    createSearchField(): void;
    createOverview(): void;
    createResults(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    show(): void;
    hide(): void;
    setMode(a: any): void;
    updateSummary(): void;
    updateSearchChrome(): void;
    clearSearch(): void;
    onSearchInput(a: any, b?: boolean): void;
    search(): Promise<void>;
    renderResults(): void;
    createResultRow /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    showOverview(): void;
    renderRecent(): void;
    clearRecent(): void;
    invalidateFriends(): void;
    refreshFriends(): void;
    loadFriends(): Promise<void>;
    renderFriends(): void;
    createRow /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    updateAvatars(): void;
    loadAvatars(a: any): Promise<void>;
    scheduleAvatarBake(): void;
    resetAvatars(): void;
    static isGuest(): boolean;
    static createHeading /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Container<PIXI.ContainerChild>;
    static createTextButton /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Container<PIXI.ContainerChild>;
    static parseSeen(a: any): Date | null;
    static timeAgo(a: any, b?: number): string;
    static readRecent(): any;
    static writeRecent(a: any): void;
    static recentOwner(): string;
    static rememberPlayer(a: any): void;
}
declare namespace MemberBrowserMenu {
    var OVERVIEW: string;
    var RESULTS: string;
    var SEARCHING: string;
    var SEARCH_DONE: string;
    var SEARCH_FAILED: string;
    var LAYOUT: {
        searchX: number;
        searchY: number;
        searchWidth: number;
        searchHeight: number;
        headerY: number;
        listX: number;
        listY: number;
        listWidth: number;
        listHeight: number;
        columnGap: number;
    };
    var COLUMNS: {
        clan: number;
        level: number;
        skill: number;
        chevron: number;
    };
    var COMPACT_LEVEL_X: number;
    var RESULT_ROW_HEIGHT: number;
    var COMPACT_ROW_HEIGHT: number;
    var ROW_GAP: number;
    var CREST_SIZE: number;
    var NAME_MIN: number;
    var NAME_MAX: number;
    var NAME_CHARS: string;
    var RESULT_LIMIT: number;
    var SEARCH_DELAY_MS: number;
    var FRIENDS_REFRESH_MS: number;
    var RECENT_KEY: string;
    var RECENT_MAX: number;
    var AVATAR_BATCH: number;
    var RENDER_BUDGET_MS: number;
}
declare class PlayerRow extends PIXI.Container {
    rowWidth: any;
    rowHeight: any;
    middle: number;
    index: any;
    highlight: boolean;
    accountId: number;
    hovered: boolean;
    avatarReady: boolean;
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    avatar: PIXI.Container<PIXI.ContainerChild>;
    avatarView: PIXI.Sprite;
    nameText: any;
    chevron: any;
    constructor(a: any, b: any, c: any, d: any, e?: boolean);
    fitName(a: any, b?: any[]): void;
    addStat /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    addDetail /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    addChevron(a: any): void;
    setOnline(): void;
    paint(): void;
    setAvatar(a: any): void;
}
declare namespace PlayerRow {
    var ACCESS: string;
    var AVATAR_X: number;
    var NAME_X: number;
}
declare var clanbrowsermenu: {};
declare class ClanBrowserMenu extends Feature {
    searchTimeout: number | null;
    lastRefresh: number;
    searchRequest: number;
    clans: any[];
    clanPropSort: string;
    clanPropDir: number;
    searchValue: string;
    panelWidth: number;
    panelHeight: number;
    background: any;
    titleText: PIXI.Text;
    summaryText: any;
    closeButton: ImgButton;
    searchField: InputField;
    searchIcon: any;
    searchPlaceholder: any;
    headerLine: PIXI.Graphics;
    placeText: any;
    nameText: PIXI.Container<PIXI.ContainerChild>;
    membersText: PIXI.Container<PIXI.ContainerChild>;
    experienceRankingText: PIXI.Container<PIXI.ContainerChild>;
    skillRankingText: PIXI.Container<PIXI.ContainerChild>;
    list: ClanScrollList;
    constructor();
    createSortHeader /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): PIXI.Container<PIXI.ContainerChild>;
    updateSortHeaders(): void;
    updatePlaceholder(): void;
    updateSummary(a?: any): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    show(): void;
    hide(): void;
    onSearch(a?: boolean): void;
    search(): Promise<void>;
    sortClans(a?: string, b?: number): void;
}
declare namespace ClanBrowserMenu {
    var LAYOUT: {
        searchX: number;
        searchY: number;
        searchWidth: number;
        searchHeight: number;
        headerY: number;
        listX: number;
        listY: number;
        listWidth: number;
        listHeight: number;
    };
    var COLUMNS: {
        place: number;
        crest: number;
        name: number;
        members: number;
        level: number;
        skill: number;
        chevron: number;
    };
    var ROW_HEIGHT: number;
    var ROW_GAP: number;
    var CREST_SIZE: number;
}
declare class ClanTableRow extends PIXI.Container {
    index: any;
    own: boolean;
    rowWidth: number;
    interactive: boolean;
    cursor: string;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    hovered: boolean;
    placeText: any;
    crest: ClanCrest;
    nameText: any;
    ownTag: PIXI.Container<PIXI.ContainerChild> | undefined;
    membersText: any;
    experienceText: any;
    skillText: any;
    skillTitle: any;
    chevron: any;
    constructor(a: any, b: any, c?: boolean);
    setIndex(a?: number): void;
    paint(): void;
}
declare var accountmenustyle: {};
declare class AccountMenuStyle {
    static text(a: any, b?: string, c?: any): PIXI.Text;
    static addHeader /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static createFormPanel /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    static createStatusPanel(a: any, b: any, c?: any): PIXI.Graphics;
    static drawStatusPanel /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
}
declare var loginmenu: {};
declare class LoginMenu extends Feature {
    storeCredentialFlag: boolean;
    panelWidth: number;
    panelHeight: number;
    background: any;
    ox: number;
    oy: number;
    closeButton: ImgButton;
    usernameTitle: PIXI.Text;
    passwordTitle: PIXI.Text;
    errorMessage: PIXI.Text;
    nameField: InputField;
    passwordField: InputField;
    storeCredential: Checkbox;
    submitButton: LoginActionButton;
    completedContainer: PIXI.Container<PIXI.ContainerChild>;
    completedPanelWidth: number;
    completedPanelHeight: number;
    completedBackground: PIXI.Graphics;
    completedText: PIXI.Text;
    completedButton: LoginActionButton;
    constructor();
    placeCompletedPanel(): void;
    layoutCompletedPanel(): void;
    show(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    reset(): void;
    validateForm(): {
        valid: boolean;
        error: string;
    };
    onSubmitButtonReleased(): void;
    displayLoadingMessage(): void;
    displayCompletedMessage(): void;
    onCompletedButtonReleased(): void;
    onCancelButtonReleased(): void;
    displayErrorMessage(a: any): void;
}
declare class LoginActionButton extends PIXI.Container {
    id: any;
    buttonWidth: number;
    buttonHeight: number;
    primary: boolean;
    enabled: boolean;
    hovered: boolean;
    pressed: boolean;
    tintColor: any;
    interactive: boolean;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    icon: PIXI.Sprite | null;
    label: PIXI.Text;
    cursor: PIXI.Cursor | (string & {}) | undefined;
    pressPointerId: any;
    constructor(a: any, b?: any, { width: c, primary: d, fontSize: e, }?: {
        fontSize?: number | undefined;
        primary?: boolean | undefined;
        width?: number | undefined;
    });
    setText(a: any): void;
    setTint(a: any): void;
    layoutContent(): void;
    draw(): void;
    onMouseDown(a: any): void;
    onMouseUp(a: any): void;
    onMouseOver(): void;
    onMouseOut(): void;
    disable(): void;
    enable(): void;
}
declare var checkbox: {};
declare class Checkbox extends PIXI.Container {
    id: any;
    labelText: any;
    checked: any;
    colors: any;
    boxSize: number;
    hover: boolean;
    enabled: boolean;
    labelTint: any;
    interactive: boolean;
    icon: PIXI.Graphics;
    checkMark: PIXI.Graphics;
    label: any;
    mouseOutListener: (() => void) | null;
    mouseOverListener: (() => void) | null;
    mouseDownListener: ((a: any) => void) | null;
    hitArea: PIXI.Rectangle;
    constructor(a: any, b: any, c: any, d?: any, e?: number);
    onMouseDown(a: any): void;
    onMouseOver(): void;
    onMouseOut(): void;
    draw(): void;
    setChecked(a: any, b?: boolean): void;
    setEnabled(a: any): void;
    setTint(a: any): void;
}
declare namespace Checkbox {
    var CHANGE: string;
}
declare var registermenu: {};
declare class RegisterMenu extends Feature {
    challengeTexture: PIXI.Texture<PIXI.TextureSource<any>> | null;
    hasVerifiedEmail: boolean;
    emailDisabled: boolean;
    isSubmitting: boolean;
    panelWidth: number;
    panelHeight: number;
    background: any;
    ox: number;
    oy: number;
    closeButton: ImgButton;
    emailCheck: Checkbox;
    emailTitle: PIXI.Text;
    usernameTitle: PIXI.Text;
    passwordTitle: PIXI.Text;
    errorMessage: PIXI.Text;
    emailField: InputField;
    nameField: InputField;
    passwordField: InputField;
    submitButton: LoginActionButton;
    loadingContainer: PIXI.Container<PIXI.ContainerChild>;
    loadingBackground: PIXI.Graphics;
    loadingText: PIXI.Text;
    emailVerificationContainer: PIXI.Container<PIXI.ContainerChild>;
    emailVerificationBackground: PIXI.Graphics;
    emailVerificationText: PIXI.Text;
    emailVerificationWarning: PIXI.Text;
    emailVerificationField: InputField;
    verifyBox: Checkbox;
    verificationBoxWarning: PIXI.Text;
    emailVerificationButton: LoginActionButton;
    emailVerificationCancelButton: LoginActionButton;
    completedContainer: PIXI.Container<PIXI.ContainerChild>;
    completedPanelWidth: number;
    completedPanelHeight: number;
    completedBackground: PIXI.Graphics;
    completedTitle: PIXI.Text;
    completedHeaderLine: PIXI.Graphics;
    completedText: PIXI.Text;
    completedButton: LoginActionButton;
    constructor();
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    validateForm(): {
        valid: boolean;
        error: string;
    };
    onSubmitButtonReleased(): void;
    reset(): void;
    show(): void;
    hide(): void;
    resetRobotChallenge(): void;
    onCancelButtonReleased(): void;
    onCompletedButtonReleased(): void;
    onCancelEmailVerificationButtonReleased(): void;
    onEmailVerificationButtonReleased(): void;
    submitForm /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    displayLoadingMessage(): void;
    displayEmailVerification(): void;
    displayCompletedMessage(a?: boolean): void;
    displayErrorMessage(a: any): void;
}
declare namespace RegisterMenu {
    var EmailWhitelist: string[];
}
declare var upresetmenu: {};
declare class UPResetMenu extends Feature {
    challengeTexture: PIXI.Texture<PIXI.TextureSource<any>> | null;
    challengeRequestId: number;
    preferredCheck: string;
    panelWidth: number;
    panelHeight: number;
    background: any;
    ox: number;
    oy: number;
    closeButton: ImgButton;
    emailTitle: PIXI.Text;
    recoverTitle: PIXI.Text;
    captchaTitle: PIXI.Text;
    errorMessage: PIXI.Text;
    emailField: InputField;
    nameCheck: Checkbox;
    passwordCheck: Checkbox;
    robotChallengeField: InputField;
    robotChallengeContainer: PIXI.Container<PIXI.ContainerChild>;
    robotChallenge: PIXI.Sprite;
    submitButton: LoginActionButton;
    loadingContainer: PIXI.Container<PIXI.ContainerChild>;
    loadingBackground: PIXI.Graphics;
    loadingText: PIXI.Text;
    completedContainer: PIXI.Container<PIXI.ContainerChild>;
    completedBackground: PIXI.Graphics;
    completedText: PIXI.Text;
    completedButton: LoginActionButton;
    constructor();
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    show(): void;
    hide(): void;
    resetRobotChallenge(): void;
    validateForm(): {
        valid: boolean;
        error: string;
    };
    onSubmitButtonReleased(): void;
    displayLoadingMessage(): void;
    displayCompletedMessage(): void;
    onCompletedButtonReleased(): void;
    onCancelButtonReleased(): void;
    displayErrorMessage(a: any): void;
    reset(): void;
}
declare namespace UPResetMenu {
    var CHECK_NAME: string;
    var CHECK_PASSWORD: string;
}
declare var accounttab: {};
declare class AccountTab extends Feature {
    w: any;
    h: any;
    sectionWidth: number;
    ox: number;
    oy: number;
    sections: number;
    currentSection: number;
    accountSettingsTitle: PIXI.Text;
    tableContainerMask: PIXI.Graphics;
    scrollLeftButton: ProfileActionButton;
    scrollRightButton: ProfileActionButton;
    passwordBackground: PIXI.Graphics;
    passwordResetTitle: PIXI.Text;
    oldPasswordTitle: PIXI.Text;
    newPasswordTitle: PIXI.Text;
    repeatPasswordTitle: PIXI.Text;
    savePasswordButton: ProfileActionButton;
    oldPasswordField: InputField;
    newPasswordField: InputField;
    repeatPasswordField: InputField;
    errorMessage: PIXI.Text;
    successMessage: PIXI.Text;
    changeNameBackground: PIXI.Graphics;
    changeNameTitle: PIXI.Text;
    nameField: InputField;
    verificationPasswordField: InputField;
    usernameInfo: PIXI.Text;
    saveUsernameButton: ProfileActionButton;
    goldIcon: PIXI.Sprite;
    goldInfo: PIXI.Text;
    changeUsernameErrorMessage: PIXI.Text;
    changeUsernameSuccessMessage: PIXI.Text;
    emailSending: boolean;
    emailConnected: boolean;
    emailStatusRequest: number;
    connectEmailButton: ProfileActionButton;
    emailConnectedMessage: PIXI.Text;
    deactivationBackground: PIXI.Graphics;
    deactivationTitle: PIXI.Text;
    deactivationInfo: PIXI.Text;
    passwordTitle: PIXI.Text;
    passwordField: InputField;
    deactivateButton: ProfileActionButton;
    deactivationErrorMessage: PIXI.Text;
    emailFocusListener: () => Promise<void>;
    emailPanel: PIXI.Container<PIXI.ContainerChild> | undefined;
    emailField: InputField | undefined;
    sendEmailButton: ProfileActionButton | undefined;
    emailMessage: PIXI.Text | undefined;
    constructor(a: any, b?: any);
    createEmailPanel(): void;
    openEmailPanel(): void;
    closeEmailPanel(): void;
    setEmailConnected(a: any): void;
    refreshEmailConnection(): Promise<void>;
    onSendEmailButtonReleased(): Promise<void>;
    validatePasswordForm(): {
        valid: boolean;
        error: string;
    };
    validateDeactivationForm(): {
        valid: boolean;
        error: string;
    };
    validateNameChangeForm(): {
        valid: boolean;
        error: string;
    };
    onSavePasswordButtonReleased(): Promise<void>;
    onSaveUsernameButtonReleased(): Promise<void>;
    onDeactivateButtonReleased(): Promise<void>;
    displayErrorMessage(a: any): void;
    displayUsernameErrorMessage(a: any): void;
    displayDeactivationErrorMessage(a: any): void;
    load(): void;
}
declare namespace AccountTab {
    var LOGOUT: string;
}
declare var incompleteaccounttab: {};
declare class IncompleteAccountTab extends Feature {
    w: any;
    h: any;
    ox: number;
    oy: number;
    accountSettingsTitle: PIXI.Text;
    autogenDescription: PIXI.Text;
    renameButton: ProfileActionButton;
    constructor(a: any, b?: any);
}
declare var profilescrolllist: {};
declare class ProfileScrollList extends PIXI.Container {
    listWidth: any;
    listHeight: any;
    rowHeight: any;
    pitch: any;
    rowWidth: number;
    items: any[];
    rows: any[];
    create: any;
    scroll: number;
    dragging: {
        y: number;
        scroll: number;
    } | null;
    rowLayer: PIXI.Container<PIXI.ContainerChild>;
    rowMask: PIXI.Graphics;
    track: PIXI.Graphics;
    thumb: PIXI.Graphics;
    message: any;
    eventMode: string;
    hitArea: PIXI.Rectangle;
    constructor(a: any, b?: any, c?: any, d?: any);
    setItems(a: any, b: any, c?: string): void;
    setMessage(a: any): void;
    clearRows(): void;
    contentHeight(): any;
    maxScroll(): number;
    thumbHeight(): any;
    thumbY(): number;
    scrollTo(a: any): void;
    layout(): void;
    hide(): void;
    static fit(a: any, b: any, c?: number): void;
}
declare namespace ProfileScrollList {
    var GUTTER: number;
    var WHEEL_STEP: number;
}
declare var profileweapons: {};
declare class ProfileWeapons extends PIXI.Container {
    panelWidth: any;
    panelHeight: any;
    card: PIXI.Container<PIXI.ContainerChild>;
    plate: {
        y: number;
        height: number;
    };
    iconLayer: PIXI.Container<PIXI.ContainerChild>;
    weaponName: any;
    kills: any;
    killsLabel: any;
    share: any;
    totals: any[];
    list: ProfileScrollList;
    constructor(a: any, b?: any);
    static drawPlate /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    static columns(a: any): {
        place: number;
        plate: number;
        name: number;
        bar: any;
        barWidth: number;
        kills: number;
    };
    setLoading(): void;
    setError(): void;
    setWeapons(a: any): void;
    showSignature(a: any, b: any, c?: number): void;
    static createRow /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): PIXI.Container<PIXI.ContainerChild>;
    hide(): void;
}
declare namespace ProfileWeapons {
    var CARD_WIDTH: number;
    var PAD: number;
    var PLATE_Y: number;
    var PLATE_HEIGHT: number;
    var HEADER: number;
    var ROW_HEIGHT: number;
    var PITCH: number;
    var PLACE_COLORS: number[];
}
declare var profilechannels: {};
declare class ProfileChannels extends PIXI.Container {
    panelWidth: any;
    panelHeight: any;
    background: any;
    contentX: any;
    contentY: number;
    contentWidth: number;
    cardHeight: number;
    cardLayer: PIXI.Container<PIXI.ContainerChild>;
    cards: {};
    constructor(a: any, b: any, c: any, d: any, e?: boolean);
    setChannels(a: any): void;
    static normalizeUrl /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static describe /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        url: any;
        handle: any;
        address: any;
    } | null;
}
declare namespace ProfileChannels {
    var TYPES: string[];
    var PLATFORMS: {
        youtube: {
            title: string;
            color: number;
            logo: string;
            logoSize: number[];
        };
        twitch: {
            title: string;
            color: number;
            logo: string;
            logoSize: number[];
        };
    };
    var PAD: number;
    var TEXT_X: number;
}
declare class ProfileChannelCard extends PIXI.Container {
    type: any;
    platform: any;
    cardWidth: any;
    cardHeight: any;
    linkable: boolean;
    openUrl: any;
    url: any;
    hovered: boolean;
    reservedRight: number;
    background: PIXI.Graphics;
    logo: PIXI.Sprite;
    kicker: any;
    value: any;
    detail: any;
    visit: PIXI.Container<PIXI.ContainerChild>;
    hitArea: PIXI.Rectangle;
    eventMode: PIXI.EventMode | undefined;
    cursor: PIXI.Cursor | (string & {}) | undefined;
    constructor(a: any, b: any, c: any, d?: boolean);
    static createLogo /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Sprite;
    canOpen(): boolean;
    setChannel(a: any, b?: string): void;
    setDetail(a: any, b?: any): void;
    textWidth(): number;
    draw(): void;
}
declare var tournamentmedals: {};
declare class TournamentMedals extends PIXI.Container {
    panelWidth: number;
    panelHeight: number;
    compact: boolean;
    onOpen: () => void;
    background: any;
    content: PIXI.Container<PIXI.ContainerChild>;
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    account: any;
    version: any;
    constructor(a?: number, b?: () => void, c?: number);
    static text(a: any, b: any, c: any, d: any, e?: string, f?: any, g?: any): any;
    static icon(a: any, b: any, c: any, d: any, e?: number): PIXI.Sprite;
    static clear(a: any): void;
    reset(a: any): void;
    render(a: any, b?: string): void;
    load(a: any): Promise<void>;
}
declare var medalstab: {};
declare class MedalsTab extends PIXI.Container {
    panelWidth: any;
    panelHeight: any;
    pageSize: number;
    page: number;
    medals: any[];
    content: PIXI.Container<PIXI.ContainerChild>;
    account: any;
    version: any;
    constructor(a: any, b?: any);
    reset(a: any): void;
    static award(a: any): any;
    static date(a: any): any;
    button /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    render(a?: string): void;
    load(a: any): Promise<void>;
}
declare var profileduels: {};
declare class ProfileDuels extends PIXI.Container {
    panelWidth: any;
    panelHeight: any;
    onOpenPlayer: any;
    onWatchReplay: any;
    card: PIXI.Container<PIXI.ContainerChild>;
    period: any;
    winRate: any;
    games: any;
    record: PIXI.Graphics;
    legend: PIXI.Container<PIXI.ContainerChild>;
    streaks: any[];
    rating: any;
    ratingChange: any;
    trend: any;
    trendNote: any;
    list: ProfileScrollList;
    constructor(a: any, b: any, c?: any, d?: any);
    static columns(a: any): {
        result: number;
        resultWidth: number;
        name: number;
        date: any;
        rating: number;
        change: number;
    };
    static entry /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        id: any;
        result: number;
        rated: boolean;
        delta: number | null;
        ratingBefore: string | null;
        ratingAfter: number | null;
        opponentId: string | null;
        opponentName: any;
        opponentRating: number | null;
        date: any;
        recording: any;
    };
    static summarize(a: any): {
        wins: number;
        losses: number;
        draws: number;
        streak: number;
        streakResult: null;
        bestWinStreak: number;
        ratings: never[];
    };
    static parseDate(a: any): any;
    static formatDate(a: any, b?: Date): any;
    static formatDelta(a: any): string;
    static streakText /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    setLoading(): void;
    setError(a?: string): void;
    setGames /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    showSummary /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    drawTrend /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    createRow /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): PIXI.Container<PIXI.ContainerChild>;
    createReplayButton(a: any): PIXI.Container<PIXI.ContainerChild>;
    hide(): void;
}
declare namespace ProfileDuels {
    var CARD_WIDTH: number;
    var PAD: number;
    var HEADER: number;
    var ROW_HEIGHT: number;
    var PITCH: number;
    var TREND_Y: number;
    var REPLAY_WIDTH: number;
    var HISTORY_LIMIT: number;
    var RATED: Set<string>;
    var OUTCOMES: {
        win: string;
        loss: string;
        forfeit: string;
        draw: string;
    };
    var RESULTS: {
        win: {
            label: string;
            color: string;
        };
        loss: {
            label: string;
            color: string;
        };
        draw: {
            label: string;
            color: string;
        };
        forfeit: {
            label: string;
            color: string;
        };
        opponentLeft: {
            label: string;
            color: string;
        };
        cancelled: {
            label: string;
            color: string;
        };
        live: {
            label: string;
            color: string;
        };
        error: {
            label: string;
            color: string;
        };
    };
}
declare var species: {};
declare const Species: {
    HUMAN: string;
    ROBOT: string;
    CYBORG: string;
    NINJA: string;
    labels: {
        human: string;
        robot: string;
        cyborg: string;
        ninja: string;
    };
    bodyparts: string[];
    ofItem(a: any, b?: any): any;
    ofPlayer(a: any): string;
};
declare var usermenu: {};
declare class UserMenu extends Feature {
    id: any;
    panelWidth: number;
    panelHeight: number;
    ox: number;
    oy: number;
    playerName: string;
    clanId: number;
    weaponData: any[];
    allowHistoryLoad: boolean;
    display: number;
    background: any;
    headerLine: PIXI.Graphics;
    profilePanelHeight: number;
    profilePanel: any;
    clanPanel: any;
    channels: ProfileChannels;
    w: number;
    h: number;
    closeButton: ImgButton;
    tabWidth: number;
    tabHeight: number;
    tabY: number;
    tabGap: number;
    tabStartX: number;
    generalStatsButton: PIXI.Graphics;
    generalStatsLabel: PIXI.Text;
    historyButton: PIXI.Graphics;
    historyLabel: PIXI.Text;
    weaponStatsButton: PIXI.Graphics;
    weaponStatsLabel: PIXI.Text;
    contactButton: PIXI.Graphics;
    contactLabel: PIXI.Text;
    medalsButton: PIXI.Graphics;
    medalsLabel: PIXI.Text;
    medalsContainer: MedalsTab;
    tournamentMedals: TournamentMedals;
    achievementsButton: PIXI.Graphics;
    achievementsLabel: PIXI.Text;
    achievementsContainer: AchievementsTab;
    creationLabel: PIXI.Text;
    createdText: PIXI.Text;
    activityLabel: PIXI.Text;
    activityText: PIXI.Text;
    visualizer: Visualizer;
    avatarLoader: PIXI.Container<PIXI.ContainerChild>;
    standing: ProfileStanding;
    overviewTitle: PIXI.Text;
    speciesText: PIXI.Text;
    clanLabelText: PIXI.Text;
    clanText: PIXI.Text;
    generalContainer: PIXI.Container<PIXI.ContainerChild>;
    statGrid: ProfileStatGrid;
    weaponContainer: PIXI.Container<PIXI.ContainerChild>;
    weaponsPanel: ProfileWeapons;
    historyContainer: PIXI.Container<PIXI.ContainerChild>;
    duelsPanel: ProfileDuels;
    contactContainer: PIXI.Container<PIXI.ContainerChild>;
    friendInvitationText: PIXI.Text;
    friendInvitationButton: LoginActionButton;
    analyticsProfileRequest: any;
    analyticsProfileReady: boolean | undefined;
    constructor();
    load(a: any, b?: string, c?: any): Promise<void>;
    showUnavailable(): void;
    hide(): void;
    openOpponent(a: any): void;
    watchReplay(a: any): void;
    drawTab(a: any, b?: boolean): void;
    highlightTab /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateTabStates(): void;
    displayAchievementsContainer(): void;
    setProfilePanelHeight(a: any): void;
    hideAchievementsContainer(): void;
    displayMedalsContainer(): void;
    displayGeneralContainer(): void;
    displayWeaponContainer(): void;
    displayHistoryContainer(): Promise<void>;
    displayContactContainer(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(a?: number): void;
    onCloseButtonReleased(): void;
}
declare namespace UserMenu {
    var TITLE_FILL: string;
    var TAB_FONT_SIZE: number;
    var PROFILE_HEIGHT: number;
    var ACHIEVEMENTS_HEIGHT: number;
    var GENERAL: number;
    var WEAPONS: number;
    var CONTACT: number;
    var HISTORY: number;
    var MEDALS: number;
    var ACHIEVEMENTS: number;
    var PROFILE_LOADED: string;
}
declare var overviewtab: {};
declare class OverviewTab extends Feature {
    w: any;
    h: any;
    tournamentMedals: TournamentMedals;
    ox: number;
    oy: number;
    tabWidth: number;
    tabHeight: number;
    display: number;
    weaponData: any[];
    background: any;
    channels: ProfileChannels;
    socialLinks: {};
    socialLoadVersion: number;
    generalStatsButton: PIXI.Graphics;
    generalStatsLabel: PIXI.Text;
    historyButton: PIXI.Graphics;
    historyLabel: PIXI.Text;
    weaponStatsButton: PIXI.Graphics;
    weaponStatsLabel: PIXI.Text;
    creationLabel: PIXI.Text;
    createdText: PIXI.Text;
    activityLabel: PIXI.Text;
    activityText: PIXI.Text;
    visualizer: Visualizer;
    avatarLoader: PIXI.Container<PIXI.ContainerChild>;
    overviewTitle: PIXI.Text;
    speciesText: PIXI.Text;
    generalContainer: PIXI.Container<PIXI.ContainerChild>;
    statGrid: ProfileStatGrid;
    goldBackground: any;
    weaponContainer: PIXI.Container<PIXI.ContainerChild>;
    weaponsPanel: ProfileWeapons;
    constructor(a: any, b?: any);
    createSocialLink(a: any): void;
    openSocialEditor(a: any): void;
    closeSocialEditor(a: any): void;
    updateSocialLink(a: any, b?: string, c?: boolean): void;
    pasteSocialLink(a: any): Promise<void>;
    submitSocial(a: any, b?: any): Promise<boolean>;
    load(): Promise<void>;
    hide(): void;
    drawTab(a: any, b?: boolean): void;
    highlightTab /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateTabStates(): void;
    displayGeneralContainer(): void;
    displayWeaponContainer(): void;
    update(a?: number): void;
}
declare namespace OverviewTab {
    var GENERAL: number;
    var WEAPONS: number;
}
declare var clanphotopanel: {};
declare class ClanPhotoPanel extends PIXI.Container {
    panelWidth: number;
    panelHeight: number;
    thumbnailScaleMultiplier: number;
    photoX: number;
    photoY: number;
    photoWidth: number;
    photoHeight: number;
    photoFrameInset: number;
    thumbnailResolution: number;
    members: any[];
    thumbnails: any[];
    highlights: any[];
    shadows: any[];
    landscapeSeed: number;
    blocker: PIXI.Graphics;
    background: any;
    title: PIXI.Text;
    subtitle: PIXI.Text;
    stage: PIXI.Graphics;
    stageImage: PIXI.Sprite | undefined;
    photoContainer: PIXI.Container<PIXI.ContainerChild>;
    photoMask: PIXI.Graphics;
    photoFrame: PIXI.Graphics;
    emptyText: PIXI.Text;
    hoverLabel: PIXI.Container<PIXI.ContainerChild>;
    hoverLabelBackground: PIXI.Graphics;
    hoverLabelText: PIXI.Text;
    closeButton: ProfileActionButton;
    loadingBackground: boolean | undefined;
    constructor(a?: number, b?: number);
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    createBackgroundPanel(): any;
    resizeBackgroundPanel(): void;
    drawStage(): void;
    drawPhotoMask(): void;
    drawPhotoFrame(): void;
    drawSunGlow /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    drawSkyStreaks /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    setMembers(a: any, b?: string): void;
    show(): void;
    loadBackground(): Promise<void>;
    hide(): void;
    clearThumbnails(): void;
    renderMembers(): void;
    normalizeMember /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        id: any;
        name: any;
        role: string;
        customization: any;
        weaponStats: any;
        score: number;
        index: null;
    };
    parseNumber /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    parseCustomization(a: any): any;
    isEmptyCustomization(a: any): boolean;
    assignMemberSlots /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    pickStandingPose /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): "salute" | "wave" | null;
    createSlots(a: any): {
        x: number;
        y: number;
        scale: number;
        row: number;
        pose: string | null;
        facing: number;
    }[];
    updateSlotGeometry(a: any): void;
    pickLandscapePalette(a: any): {
        skyTop: number;
        skyMid: number;
        skyLow: number;
        skyNearHorizon: number;
        sun: number;
        cloudLight: number;
        cloudWarm: number;
        cloudShadow: number;
        hillsBack: number;
        hillsFront: number;
        ground: number;
        grass: number;
    };
    drawHillLayer /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): void;
    hashString(a: any): number;
    createRandom(a: any): () => number;
    randRange /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    addMemberShadow(a: any): void;
    addMemberThumbnail(a: any, b: any, c?: number): void;
    getMemberWeaponAngle /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    getThumbnailHitArea(a: any): PIXI.Rectangle;
    createThumbnailHighlight /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Graphics;
    onMemberSelected /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    stopInteractionEvent(a: any): void;
    showMemberLabel /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onMemberHover /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    onMemberHoverOut /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    moveMemberLabel(a: any): void;
    hideMemberLabel(): void;
    drawMemberLabelBackground(): void;
    formatLabelName(a: any): any;
    formatRoleName(a: any): "Captain" | "Leader" | "Member";
}
declare namespace ClanPhotoPanel {
    var USER_ACCESS: string;
    var HIDE: string;
}
declare var clantab: {};
declare class ClanTab extends Feature {
    w: any;
    h: any;
    loadRequest: number;
    clan: any;
    role: string;
    leaderTransfer: any;
    clanPhotoMembers: any[];
    creationContainer: PIXI.Container<PIXI.ContainerChild>;
    displayContainer: PIXI.Container<PIXI.ContainerChild>;
    clanPhotoPanel: ClanPhotoPanel;
    previewCrest: ClanCrest | undefined;
    previewName: any;
    previewMeta: any;
    previewNameWidth: number | undefined;
    clanNameCounter: any;
    clanNameField: InputField | undefined;
    createClanButton: LobbyActionButton | undefined;
    goldIcon: PIXI.Sprite | undefined;
    goldInfo: any;
    createClanErrorMessage: any;
    crest: ClanCrest | undefined;
    nameText: any;
    createdText: any;
    nameRight: number | undefined;
    heroStats: {} | undefined;
    roleIconPlate: PIXI.Graphics | undefined;
    roleIcon: any;
    roleText: any;
    permissions: PIXI.Container<PIXI.ContainerChild> | undefined;
    roleDivider: PIXI.Graphics | undefined;
    inviteHeading: any;
    inviteText: any;
    leaderTransferContainer: PIXI.Container<PIXI.ContainerChild> | undefined;
    leaderTransferBackground: PIXI.Graphics | undefined;
    leaderTransferHeading: any;
    leaderTransferText: any;
    leaderTransferAcceptButton: LobbyActionButton | undefined;
    leaderTransferDeclineButton: LobbyActionButton | undefined;
    leaderTransferCancelButton: LobbyActionButton | undefined;
    leaderTransferErrorText: any;
    leaveClanButton: LobbyActionButton | undefined;
    memberPanel: PIXI.Graphics | undefined;
    membersTitle: any;
    memberText: any;
    membersHint: any;
    clanPhotoButton: LobbyActionButton | undefined;
    memberList: ClanMemberList | undefined;
    leaveClanContainer: PIXI.Container<PIXI.ContainerChild> | undefined;
    leaveClanTitle: any;
    leaveClanVerificationText: any;
    leaveClanErrorText: any;
    leaveClanDeclineButton: LobbyActionButton | undefined;
    leaveClanAcceptButton: LobbyActionButton | undefined;
    dropdownShade: PIXI.Graphics | undefined;
    memberDropdown: MemberDropdown | undefined;
    permissionsBottom: any;
    constructor(a: any, b?: any);
    static text(a: any, b: any, c: any, d?: any): any;
    static kicker /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    createCreationSection(): void;
    addGuideItem /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): number;
    updateCreationPreview(): void;
    createOverviewSection(): void;
    createLeaveDialog(): void;
    createMemberDropdown(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    resizeClanPhotoPanel /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    load(): Promise<void>;
    displayCreate(): void;
    displayOverview(a: any): Promise<void>;
    displayStats /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setHeroStat(a: any, b: any, c?: any, d?: number): void;
    displayRole(a: any): void;
    layoutRoleSections(): void;
    setTransferError(a: any): void;
    memberActions(a: any): {} | null;
    showDropdown /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    hideDropdown(): void;
    validateClanCreationForm(): {
        valid: boolean;
        error: string;
    };
    onCreateClanButtonReleased(): Promise<void>;
    onLeaveClanButtonReleased(): void;
    closeLeaveDialog(): void;
    onClanPhotoButtonReleased(): void;
    onLeaveClanAcceptButtonReleased(): Promise<void>;
    onleaveClanCancelButtonReleased(): void;
    displayLeaderTransfer(): void;
    refreshOverview(): Promise<void>;
    runMemberAction(a: any): Promise<any>;
    showMemberError(a: any): void;
    promoteMember(a: any): Promise<any>;
    demoteMember(a: any): Promise<any>;
    removeMember(a: any): Promise<any>;
    requestLeaderTransfer(a: any): Promise<void>;
    onLeaderTransferAcceptButtonReleased(): Promise<void>;
    onLeaderTransferDeclineButtonReleased(): Promise<void>;
    onLeaderTransferCancelButtonReleased(): Promise<void>;
}
declare namespace ClanTab {
    var SHOW_DROPDOWN: string;
    var ACCESS_PROFILE: string;
    var CLAN_PHOTO_SHOW: string;
    var CLAN_PHOTO_HIDE: string;
    var LAYOUT: {
        bottom: number;
        form: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
        guide: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
        hero: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
        role: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
        members: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
    };
    var CREST_SIZE: number;
    var PREVIEW_CREST_SIZE: number;
    var NAME_FIELD_WIDTH: number;
    var STAT_WIDTH: number;
    var PHOTO_BUTTON_WIDTH: number;
    var DIALOG_WIDTH: number;
    var DIALOG_HEIGHT: number;
    var STATS: {
        level: string;
        skill: string;
        levelRank: string;
        skillRank: string;
    };
    var PERMISSIONS: {
        leader: string[];
        captain: string[];
        member: string[];
    };
    var GUIDE: string[][];
}
declare class MemberDropdown extends PIXI.Container {
    eventMode: string;
    dropdownWidth: number;
    dropdownHeight: number;
    background: PIXI.Graphics;
    itemContainer: PIXI.Container<PIXI.ContainerChild>;
    constructor();
    display /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace MemberDropdown {
    var WIDTH: number;
    var ACTION_PROMOTE: string;
    var ACTION_DEMOTE: string;
    var ACTION_TRANSFER_LEADER: string;
    var ACTION_REMOVE: string;
}
declare class MemberDropdownActionRow extends PIXI.Container {
    text: any;
    tintValue: number;
    confirmation: boolean;
    confirming: boolean;
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    highlight: PIXI.Graphics;
    icon: any;
    actionText: any;
    constructor(a: any, b: any, c?: any, d?: boolean);
}
declare namespace MemberDropdownActionRow {
    var HEIGHT: number;
    var STYLES: {
        [MemberDropdown.ACTION_PROMOTE]: {
            icon: string;
            rotation: number;
            color: number;
        };
        [MemberDropdown.ACTION_DEMOTE]: {
            icon: string;
            color: number;
        };
        [MemberDropdown.ACTION_TRANSFER_LEADER]: {
            icon: string;
            color: number;
        };
        [MemberDropdown.ACTION_REMOVE]: {
            icon: string;
            color: number;
        };
    };
    var CONFIRM: string;
    var SELECT: string;
}
declare var settingstab: {};
declare class SettingsTab extends Feature {
    settings: {
        allow_invite: boolean;
    };
    w: number;
    h: number;
    ox: number;
    oy: number;
    initialized: boolean;
    background: PIXI.Graphics;
    settingsTitle: PIXI.Text;
    allowInviteCheck: Checkbox;
    regionLabel: PIXI.Text;
    regionButtons: any[];
    applyButton: ProfileActionButton;
    saveStatus: PIXI.Text;
    saving: boolean | undefined;
    initializedFor: any;
    preferredRegion: any;
    constructor(a?: number, b?: number);
    onApplyButtonReleased(): Promise<void>;
    updateRegionSelection(): void;
    load(): Promise<void>;
}
declare var profilemenu: {};
declare class ProfileMenu extends Feature {
    tab: any;
    panelWidth: number;
    panelHeight: number;
    background: any;
    headerLine: PIXI.Graphics;
    ox: number;
    oy: number;
    tabWidth: number;
    tabHeight: number;
    tabY: number;
    overviewTabButton: PIXI.Graphics;
    overviewTabTitle: PIXI.Text;
    clanTabButton: PIXI.Graphics;
    clanTabTitle: PIXI.Text;
    accountTabButton: PIXI.Graphics;
    accountTabTitle: PIXI.Text;
    settingsTabButton: PIXI.Graphics;
    settingsTabTitle: PIXI.Text;
    medalsTabButton: PIXI.Graphics;
    medalsTabTitle: PIXI.Text;
    medalsTab: MedalsTab;
    achievementsTabButton: PIXI.Graphics;
    achievementsTabTitle: PIXI.Text;
    achievementsTab: AchievementsTab;
    closeButton: ImgButton;
    overviewTab: OverviewTab;
    accountTab: AccountTab;
    incompleteAccountTab: IncompleteAccountTab;
    clanTab: ClanTab;
    settingsTab: SettingsTab;
    publicProfileButton: LoginActionButton;
    pendingCelebration: any;
    constructor();
    drawTab(a: any, b?: boolean): void;
    updateTabStates(): void;
    openTab(a: any, b?: boolean): void;
    update(a?: number): void;
    show(): void;
    hide(): void;
    reset(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    raisePhotoPanelLayer(): void;
    restorePhotoPanelLayer(): void;
}
declare namespace ProfileMenu {
    var TAB_FONT_SIZE: number;
    var TAB_OVERVIEW: string;
    var TAB_CLAN: string;
    var TAB_ACCOUNT: string;
    var TAB_SETTINGS: string;
    var TAB_MEDALS: string;
    var TAB_ACHIEVEMENTS: string;
}
declare var achievementnotice: {};
declare class AchievementNotice extends PIXI.Container {
    onOpen: any;
    ids: any[];
    eventMode: string;
    cursor: string;
    time: number;
    content: PIXI.Container<PIXI.ContainerChild>;
    hovered: boolean;
    defs: any;
    leaving: boolean | undefined;
    W: number | undefined;
    H: number | undefined;
    background: PIXI.Graphics | undefined;
    closeButton: ImgButton | undefined;
    hitArea: PIXI.IHitArea | null | undefined;
    badges: PIXI.ContainerChild[] | undefined;
    leaveTime: number | undefined;
    baseY: number | undefined;
    constructor(a: any);
    show /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    build(): void;
    paint(): void;
    close(a: any): void;
    update(a?: number): void;
    resize(a: any): void;
}
declare var userinput: {}, UserInput: EventDispatcher & {
    pressed: {};
    hasFocus: boolean;
    setFocus: (a: any) => void;
    releaseFocus: () => void;
    emulateKeyDown: (a: any) => void;
    emulateKeyUp: (a: any) => void;
    onKeyDown: (a: any) => void;
    onKeyUp: (a: any) => void;
    getMappedChar: (a: any, b?: any) => any;
    getBindingKey: (a: any) => any;
    azertyToQwerty: (a: any) => any;
    KEY_DOWN: string;
    KEY_UP: string;
    KEY_PRESS: string;
    BACKSPACE: number;
    ENTER: number;
    NUMERIC: string;
    ALPHANUMERIC: string;
    ALPHA_EXT: string;
    CHAT_SYMBOLS: string;
    WHEEL: string;
    ExclusiveWheel: null;
};
declare var characterMapCTRL: any[];
declare var arrowsInv: {
    LFT: string;
    UP: string;
    RGT: string;
    DWN: string;
}, azertyMap: any[];
declare var characterMapShift: any[];
declare var characterMap: any[];
declare var dropdown: {};
declare class Dropdown extends PIXI.Container {
    id: any;
    itemTextStyle: any;
    selectWidth: any;
    dropWidth: any;
    selectHeight: number;
    cleanItemList: boolean;
    arrowDivider: boolean;
    drawSelectorFrame: boolean;
    uppercaseSelected: boolean;
    selectorFill: any;
    selectorFillAlpha: number;
    lineWidth: number;
    title: PIXI.Text;
    hover: boolean;
    displaySelectedIcon: boolean;
    itemContainer: PIXI.Container<PIXI.ContainerChild>;
    selectedIcon: PIXI.Sprite | undefined;
    itemWidth: number;
    background: PIXI.Graphics;
    itemContainerBackground: PIXI.Graphics;
    dragPointerId: any;
    items: any;
    itemList: any[];
    maxVisibleItems: number;
    scrollOffset: number;
    visibleCount: number;
    dragMoved: boolean;
    previousWheel: any;
    wheelListener: (g: any) => void;
    scrollIndicator: PIXI.Graphics;
    selected: PIXI.Text;
    selectedId: any;
    interactive: boolean;
    expanded: boolean;
    dropdownIcon: PIXI.Sprite;
    selectorRadius: any;
    selectorStroke: any;
    dragStartY: any;
    icon: PIXI.Sprite | undefined;
    constructor(a: any, b: any, c: any, d: any, e?: boolean, f?: any);
    setSelectorLayout(a: any): void;
    formatSelectedTitle(a: any): any;
    disable(): void;
    enable(): void;
    clear(): void;
    addItem /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    onMouseDown(): void;
    setTint(a: any): void;
    onMouseOver(): void;
    onMouseOut(): void;
    getValue(): any;
    setValue(a: any): void;
    expand(): void;
    collapse(): void;
    fitVisibleCount(): number;
    listScale(): number;
    scrollBy(a: any): void;
    layoutItems(): void;
    onItemPointerDown(a: any): void;
    onDragMove(a: any): void;
    onItemSelected(a: any): void;
    getItem(a: any, b: any, c: any, d: any, e?: number, f?: number): PIXI.Container<PIXI.ContainerChild>;
    draw(): void;
    drawScrollIndicator /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace Dropdown {
    var ITEM_HEIGHT: number;
    var ARROW_CELL_WIDTH: number;
    var MAX_VISIBLE_ITEMS: number;
    var MIN_VISIBLE_ITEMS: number;
    var DRAG_THRESHOLD: number;
    var CloneItemTextStyle: (a?: any) => any;
    var Instances: any[];
    var CollapseInstances: () => void;
    var RemoveInstances: () => void;
    var AddInstance: (a: any) => void;
    var RemoveInstance: (a: any) => void;
}
declare var shopui: {};
declare class ShopUI {
    static text(a: any, b: any, c?: any, d?: any): any;
    static kicker(a: any, b?: any, c?: any): any;
    static fit /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static centerY /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static isPremium(a: any): boolean;
    static isOwned(a: any): boolean;
    static currencyOf(a: any): any;
    static currencyColor(a: any): any;
    static currencyName(a: any): any;
    static setCurrencyIcon /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static drawPlate(a: any, b: any, c: any, d: any, e: any, f?: boolean): void;
    static drawRow(a: any, b: any, c: any, { selected: d, hovered: e, stripe: f }?: {
        hovered?: boolean | undefined;
        selected?: boolean | undefined;
        stripe?: any | undefined;
    }): void;
    static gearTexture(a: any, b?: string): any;
    static weaponIdOf(a: any): any;
    static createWeaponArt(a: any, b?: string): any;
    static fitArt(a: any, b: any, c: any, d: any, e: any, f?: number): any;
    static glowTexture(): any;
    static createStage(a: any, b: any, c?: boolean): PIXI.Container<PIXI.ContainerChild>;
    static tag(a: any, b: any, c?: any, d?: number): PIXI.Container<PIXI.ContainerChild>;

    static glow: any;}
declare namespace ShopUI {
    var GOLD_COLOR: number;
    var SAPPHIRE_COLOR: number;
    var GREEN_SAPPHIRE_COLOR: number;
    var CURRENCIES: {
        gold: {
            name: string;
            texture: string;
            color: number;
        };
        blue_sapphire: {
            name: string;
            texture: string;
            color: number;
        };
        green_sapphire: {
            name: string;
            texture: string;
            color: number;
        };
    };
    var OWNED_COLOR: number;
}
declare class ShopPriceTag extends PIXI.Container {
    eventMode: string;
    size: number;
    priceLabel: any;
    currencyIcon: PIXI.Sprite;
    ownedIcon: any;
    currency: any;
    constructor(a: any, b?: number);
    update(a: any): void;
    layout(a?: boolean, b?: any): void;
    get tagWidth(): any;
}
declare var itemoverview: {};
declare class ItemOverview extends PIXI.Container {
    items: any[];
    species: string;
    classification: string;
    sourceItems: any[];
    listY: number;
    listTopInset: number;
    title: any;
    countLabel: any;
    filterFrame: PIXI.Graphics;
    filterButtons: {
        button: PIXI.Graphics;
        label: any;
        width: number;
        classification: string;
        hovered: boolean;
    }[];
    filterWidth: number;
    speciesDropdown: Dropdown;
    background: PIXI.Graphics;
    comingSoon: any;
    container: PIXI.Container<PIXI.ContainerChild>;
    containerMask: PIXI.Graphics;
    scrollbar: IOScrollbar;
    selectedId: any;
    companionId: any;
    itemPrefix: any;
    constructor(a?: number);
    show(): void;
    hide(): void;
    setTitle(a: any): void;
    contentHeight(): number;
    select(a: any): void;
    selectAndReveal(a: any, b?: boolean): void;
    setCompanion(a: any): void;
    revealItem(a: any): void;
    loadItems(a: any, b: string | undefined, c: any, d: any, e?: boolean): void;
    setClassificationFilter(a: any): void;
    updateFilterButtons(): void;
    setSpeciesFilter(a: any): void;
    renderItems(a: any): void;
    onItemSelected(a: any, b?: boolean): void;
}
declare namespace ItemOverview {
    var SELECT: string;
    var LOAD_SET: string;
    var ROW_SPACING: number;
    var LAYOUT: {
        width: number;
        rowWidth: number;
        listY: number;
        legacyListY: number;
        filterY: number;
        filterHeight: number;
        filterGap: number;
        segments: number[];
    };
}
declare class IOScrollbar extends PIXI.Container {
    scrolling: boolean;
    h: number;
    bh: number;
    oy: number;
    hovered: boolean;
    scrollBar: PIXI.Graphics;
    scrollPointerId: number | null;
    scrollButton: PIXI.Graphics;
    wheelListener: (b: any) => void;
    constructor(a?: number);
    draw(): void;
    enableWheel(): void;
    disableWheel(): void;
    scroll(a: any): void;
    reset(): void;
    setRatio(a: any): void;
    onMouseOver(): void;
    onMouseOut(): void;
}
declare namespace IOScrollbar {
    var SCROLL: string;
    var WIDTH: number;
}
declare class IOItem extends PIXI.Container {
    hovered: boolean;
    selected: boolean;
    data: any;
    itemBackground: PIXI.Graphics;
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    itemIcon: any;
    itemIconBase: {
        x: any;
        y: any;
        width: any;
        height: any;
        scaleX: any;
        scaleY: any;
    };
    scaleIconOnHover: boolean;
    timeout: boolean;
    priceTag: ShopPriceTag;
    priceLabel: any;
    currencyIcon: PIXI.Sprite;
    titleLabel: any;
    setLabel: any;
    loadSetButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    speciesLabel: number | undefined;
    weaponDefaultLabel: any;
    weaponProfileLabel: any;
    constructor(a: any, b?: any);
    onMouseOver(): void;
    onMouseOut(): void;
    setItemIconHoverScale(a: any): void;
    select(a?: boolean, b?: boolean): void;
    deselect(): void;
    setWeaponStatuses /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    drawBackground(): void;
}
declare namespace IOItem {
    var SELECT: string;
    var LOAD_SET: string;
    var WIDTH: number;
    var HEIGHT: number;
    var PLATE: {
        x: number;
        width: number;
        height: number;
    };
    var HOVER_SCALE: number;
    var LOAD_SET_WIDTH: number;
    var getDisplayTitle: (a: any, b?: any) => any;
    var LimbLabels: {
        legleftupper: string;
        legleftlower: string;
        legrightupper: string;
        legrightlower: string;
        armleftupper: string;
        armleftlower: string;
        armrightupper: string;
        armrightlower: string;
    };
}
declare var itempicker: {};
declare class ItemPicker extends PIXI.Container {
    title: any;
    type: any;
    data: any;
    itemTint: number;
    prefix: any;
    callback: any;
    hovered: boolean;
    selected: boolean;
    timeout: boolean;
    interactive: boolean;
    baseOwned: boolean;
    owned: boolean;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    label: PIXI.Text;
    icon: PIXI.Sprite;
    iconBaseScale: {
        x: number;
        y: number;
    } | undefined;
    constructor(a: any, b?: any, c?: any, d?: any);
    select(): void;
    deselect(): void;
    draw(): void;
    displayItem(a: any, b?: boolean): void;
    setIconHoverScale(a: any): void;
    setTint(a: any): void;
}
declare namespace ItemPicker {
    var SELECT: string;
    var IconScales: {
        camocape: number;
        camocape_desert: number;
        camocape_jungle: number;
        camocape_snow: number;
        camocape_winter: number;
        cape_black: number;
        cape_azure: number;
    };
    var Labels: {
        Head: string;
        Belt: string;
        "Right upper leg": string;
        "Left upper leg": string;
        "Right lower leg": string;
        "Left lower leg": string;
        Torso: string;
        "Flight aura": string;
        Face: string;
        "Right shoulder": string;
        "Left shoulder": string;
        "Right hand": string;
        "Left hand": string;
        Extra: string;
    };
}
declare var colorpicker: {};
declare class ColorPicker extends PIXI.Container {
    columns: number;
    cellSize: number;
    gap: number;
    padding: number;
    headerHeight: number;
    rows: number;
    pickerWidth: number;
    pickerHeight: number;
    swatches: PIXI.Graphics[];
    selectedColor: number;
    background: PIXI.Graphics;
    title: PIXI.Text;
    preview: PIXI.Graphics;
    constructor();
    drawSwatch(a: any, b?: boolean): void;
    selectColor(a: any, b?: boolean): void;
    setSelectedColor /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
}
declare namespace ColorPicker {
    var COLOR_SELECTED: string;
    var COLORS: number[];
}
declare var purchasepanel: {};
declare class PurchasePanel extends PIXI.Container {
    container: PIXI.Container<PIXI.ContainerChild>;
    w: number;
    h: number;
    overlayWidth: any;
    overlayHeight: any;
    panelX: number;
    panelY: number;
    closeTimeout: number | null;
    activeItem: any;
    purchaseSucceeded: boolean;
    background: PIXI.Graphics;
    panelBacking: PIXI.Graphics;
    panel: any;
    kicker: any;
    itemName: any;
    title: any;
    headerLine: PIXI.Graphics;
    itemPlate: PIXI.Container<PIXI.ContainerChild>;
    itemIcon: PIXI.Sprite;
    itemType: any;
    itemMeta: any;
    itemDescription: any;
    detailWidth: number;
    summaryCard: PIXI.Graphics;
    goldIcon: any;
    itemPrice: any;
    currentTitle: any;
    currentGold: any;
    balanceIcon: any;
    remainingTitle: any;
    remainingGold: any;
    remainingIcon: any;
    shortfall: any;
    purchaseButton: LobbyActionButton;
    topupButton: LobbyActionButton;
    cancelButton: LobbyActionButton;
    successContainer: PIXI.Container<PIXI.ContainerChild>;
    successBackground: any;
    successInnerPanel: PIXI.Container<PIXI.ContainerChild>;
    successTitle: any;
    successContainerItemIcon: PIXI.Sprite;
    successItemName: any;
    successTitleDesc: any;
    closeButton: LobbyActionButton;
    static fitSprite(a: any, b: any, c: any, d?: number): any;
    constructor(a: any, b?: any);
    static showItemArt /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    static slotLabel(a: any): any;
    static clampLines /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    display(a: any): Promise<void>;
    onCancelButtonReleased(): void;
    onCloseButtonReleased(): void;
    clearCloseTimeout(): void;
    completePurchase /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onPurchaseButtonReleased(): Promise<void>;
}
declare namespace PurchasePanel {
    var CANCEL: string;
    var UPDATE: string;
    var PURCHASED: string;
    var TOPUP: string;
    var ITEM_ICON_MAX_WIDTH: number;
    var ITEM_ICON_MAX_HEIGHT: number;
    var SUCCESS_ICON_MAX_WIDTH: number;
    var SUCCESS_ICON_MAX_HEIGHT: number;
    var LAYOUT: {
        width: number;
        height: number;
        padding: number;
        plate: {
            y: number;
            width: number;
            height: number;
        };
        summary: {
            y: number;
            height: number;
        };
        buttonHeight: number;
        purchaseWidth: number;
        cancelWidth: number;
    };
    var SLOT_LABELS: {
        hair: string;
        face: string;
        torso: string;
        belt: string;
        orb: string;
        extra: string;
    };
}
declare var weaponcontainer: {};
declare class WeaponContainer extends PIXI.Container {
    leftX: any;
    topY: any;
    rightX: any;
    footerY: any;
    listY: any;
    listTopInset: number;
    wheelEnabled: boolean;
    listHeight: number;
    interactive: boolean;
    hitArea: PIXI.Rectangle;
    customizations: any[];
    weaponItems: any[];
    activeCustomization: any;
    selectedCustomization: any;
    selectedWeapon: any;
    title: any;
    countLabel: any;
    weaponListBackground: PIXI.Graphics;
    weaponContainer: PIXI.Container<PIXI.ContainerChild>;
    weaponMask: PIXI.Graphics;
    scrollbar: IOScrollbar;
    heroCard: PIXI.Graphics;
    heroStage: PIXI.Container<PIXI.ContainerChild>;
    heroArtLayer: PIXI.Container<PIXI.ContainerChild>;
    heroArt: any;
    heroKicker: any;
    heroTitle: any;
    heroFinish: any;
    heroTags: PIXI.Container<PIXI.ContainerChild>;
    saveStatus: any;
    finishesKicker: any;
    finishesCount: any;
    customizationOverview: FinishGrid;
    noCustomText: any;
    saveButton: any;
    buyButton: any;
    profileButton: any;
    noWeaponsText: PIXI.Text | undefined;
    heroArtKey: any;
    constructor(a: any, b: any, c: any, d: any, e?: number);
    show(): void;
    hide(): void;
    weaponListHeight(): number;
    updateWheelTarget(a: any): void;
    setCustomizations(a: any): void;
    setActiveCustomization(a: any): void;
    updateWeaponStatuses(): void;
    updateWeaponListStatuses(): void;
    countFinishes(a: any): number[];
    isProfileWeapon(a: any): boolean;
    getProfileCustomization(a: any): any;
    compareWeapons /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    getWeaponCustomization(a: any): string | null;
    buildWeaponList(): void;
    selectWeapon(a: any, b?: boolean): void;
    loadCustomizationsForWeapon(a: any, b?: boolean): void;
    onCustomizationSelected(a: any): void;
    updateSelectionActions(): void;
    isOwned(a: any): any;
    setProfileSelected(a: any): void;
    setSavePending(): void;
    setSaveResult /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    drawHeroCard(): void;
    updateHero(): void;
    findActiveCustomizationId(a: any): any;
    getActiveCustomization(a: any): string | null;
    weaponIdMatches /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
}
declare namespace WeaponContainer {
    var parseData: (a: any) => any;
    var getCustomizationKey: (a: any, b?: any) => string;
    var WEAPON_SELECT: string;
    var PROFILE: string;
    var EQUIP: string;
    var LAYOUT: {
        rowSpacing: number;
        rowHeight: number;
        listOffset: number;
        rightWidth: number;
        heroHeight: number;
        stageTop: number;
        stageInset: number;
        artCenterY: number;
        artWidth: number;
        artHeight: number;
        tileHeight: number;
        buttonHeight: number;
        buttonGap: number;
        saveWidth: number;
        buyWidth: number;
        profileWidth: number;
    };
}
declare class FinishGrid extends PIXI.Container {
    gridWidth: any;
    gridHeight: any;
    items: any[];
    selectedId: any;
    offset: number;
    eventMode: string;
    hitArea: PIXI.Rectangle;
    content: PIXI.Container<PIXI.ContainerChild>;
    clip: PIXI.Graphics;
    track: PIXI.Graphics;
    constructor(a: any, b?: any);
    show(): void;
    hide(): void;
    tileWidth(): number;
    maxScroll(): number;
    scrollTo(a: any): void;
    drawTrack(): void;
    loadItems(a: any, b: any, c: any, d: any, e?: boolean): void;
    select(a: any): void;
    selectAndReveal(a: any, b?: boolean): void;
    onItemSelected(a: any, b?: boolean): void;
}
declare namespace FinishGrid {
    var COLUMNS: number;
    var GAP: number;
}
declare class FinishTile extends PIXI.Container {
    data: any;
    tileWidth: any;
    tileHeight: any;
    timeout: boolean;
    profile: boolean;
    equipped: boolean;
    hovered: boolean;
    selected: boolean;
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    itemBackground: PIXI.Graphics;
    itemIcon: any;
    artBox: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    titleLabel: any;
    priceTag: ShopPriceTag;
    priceLabel: any;
    currencyIcon: PIXI.Sprite;
    statusIcons: PIXI.Container<PIXI.ContainerChild>;
    equippedIcon: any;
    profileIcon: any;
    constructor(a: any, b?: any, c?: any);
    fitIcon(a: any): void;
    select(a?: boolean, b?: boolean): void;
    deselect(): void;
    setWeaponStatuses /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    drawBackground(): void;
}
declare namespace FinishTile {
    var ART_HEIGHT: number;
}
declare class WeaponListItem extends PIXI.Container {
    data: any;
    hovered: boolean;
    selected: boolean;
    interactive: boolean;
    cursor: string;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    customTexture: any;
    icon: any;
    title: any;
    typeLabel: any;
    finishLabel: any;
    profileLabel: PIXI.Container<PIXI.ContainerChild>;
    iconBase: {
        x: any;
        y: any;
        width: any;
        height: any;
        scaleX: any;
        scaleY: any;
    } | undefined;
    constructor(a: any);
    select(): void;
    setSelected(a: any): void;
    setProfile(a: any): void;
    setFinishes /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    fitTitle(): void;
    setCustomization(a: any): void;
    setIconHoverScale(a: any): void;
    draw(): void;
}
declare namespace WeaponListItem {
    var SELECT: string;
}
declare var particlecontainer: {};
declare class ParticleContainer extends PIXI.Container {
    lastUpdate: number;
    terrainMesh: any;
    collisionIndex: any;
    collisionCells: any[];
    eventMode: string;
    spritePools: any;
    particleChildren: any[];
    batchPool: any[];
    expiredBatches: any[];
    expiredParticles: any[];
    trailParticles: any[];
    maxPoolSize: number;
    invalidParticleWarnings: Set<any>;
    weaponEffectOrigin: PIXI.Point | undefined;
    weaponEffectPoint: PIXI.Point | undefined;
    constructor(a?: any);
    spawn /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    addCore /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    addParticle(a: any): void;
    recycleBatch(a: any): void;
    warnInvalidParticle /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    acquireParticle /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    releaseParticle(a: any): void;
    positionWeaponEffect(a: any): boolean;
    update(a: any): void;
    updateParticleTrails(a: any): void;
    configureVelocityStretch /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateVelocityAppearance(a: any): void;
    updateStretchRatios(a: any): void;
    updateCollidingParticle /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    collisionCandidates /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    checkCollision(a: any, b: any, c: any, d: any, e: any, f?: number): void;
    absorbBloodParticle /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    clear(): void;
    destroy(a: any): void;
}
declare var customizationsuccessfx: {};
declare class CustomizationSuccessFX extends PIXI.Container {
    eventMode: string;
    glow: PIXI.Sprite;
    rings: PIXI.Graphics[];
    arcs: PIXI.Graphics;
    rays: PIXI.Graphics;
    particles: ParticleContainer;
    duration: number | undefined;
    purchase: any;
    charge: number | undefined;
    nextSpark: number | undefined;
    elapsed: number | undefined;
    burst: boolean | undefined;
    target: any;
    targetScaleX: any;
    targetScaleY: any;
    constructor();
    play /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    stop(): void;
    spark(a: any, b: any, c: any, d: any, e: any, f: any, g?: boolean): void;
    update(a: any): void;
}
declare var sapphirepanel: {};
declare class SapphirePanel extends PIXI.Container {
    onBalance: any;
    generation: number;
    busy: boolean;
    balance: any;
    view: string;
    eventMode: string;
    hitArea: PIXI.Rectangle;
    panel: PIXI.Container<PIXI.ContainerChild>;
    title: any;
    balanceTitle: any;
    balanceIcon: PIXI.Sprite;
    balanceText: any;
    content: PIXI.Container<PIXI.ContainerChild>;
    footerY: number;
    note: any;
    closeButton: any;
    backButton: any;
    historyButton: any;
    retryButton: any;
    checkButton: any;
    checkoutButton: any;
    doneButton: any;
    order: any;
    paymentId: any;
    orders: any;
    packages: any;
    sandbox: boolean | undefined;
    notice: any;
    failure: any;
    canRetry: boolean | undefined;
    checkout: {
        paymentId: any;
        url: string;
    } | null | undefined;
    attempts: number | undefined;
    pollSerial: any;
    dismissed: Set<any> | undefined;
    lastPoll: number | undefined;
    pollTimer: number | undefined;
    wallet: any;
    onFocus: (() => void) | undefined;
    constructor(a: any, b?: number, c?: number);
    open(): Promise<void>;
    storageKey(): string;
    remember(a: any): void;
    restore(a: any): void;
    watch(a: any, b?: any): void;
    buy(a: any): Promise<void>;
    reopenCheckout(): void;
    resume(): void;
    choosePackage(): void;
    showHistory(): Promise<void>;
    poll(a: any, b: any, c?: string): Promise<void>;
    updateWallet(a: any): void;
    listen(a: any): void;
    close(): void;
    destroy(a: any): void;
    show(a: any): void;
    setBalance(a: any): void;
    render(): void;
    text(a: any, b: any, c: any, d: any, e: any, f?: number, g?: any): any;
    message /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): null;
    renderLoading(): any[];
    renderPackages(): any[];
    packageStatus(): any[];
    renderPayment(): any[];
    renderHistory(): any[];
    static isOpen(a: any): boolean;
    static time(a: any): number;
    static date(a: any): string;
    static price /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
}
declare namespace SapphirePanel {
    var LOADING: string;
    var PACKAGES: string;
    var PAYMENT: string;
    var HISTORY: string;
    var RECOVER_MS: number;
    var LAYOUT: {
        width: number;
        height: number;
        padding: number;
        gap: number;
        buttonHeight: number;
        cards: {
            y: number;
            height: number;
        };
        rows: {
            y: number;
            height: number;
            count: number;
        };
    };
    var STATES: {
        opening: {
            icon: string;
            color: string;
            label: string;
            title: string;
            body: string;
        };
        creating: {
            icon: string;
            color: string;
            label: string;
            title: string;
            body: string;
        };
        pending: {
            icon: string;
            color: string;
            label: string;
            title: string;
            body: string;
        };
        paid: {
            icon: string;
            color: string;
            label: string;
            title: string;
            body: string;
        };
        refund_pending: {
            icon: string;
            color: string;
            label: string;
            title: string;
            body: string;
        };
        refunded: {
            icon: string;
            color: string;
            label: string;
            title: string;
            body: string;
        };
        canceled: {
            icon: string;
            color: string;
            label: string;
            title: string;
            body: string;
        };
        failed: {
            icon: string;
            color: string;
            label: string;
            title: string;
            body: string;
        };
        review: {
            icon: string;
            color: string;
            label: string;
            title: string;
            body: string;
        };
    };
}
declare class SapphirePackageCard extends PIXI.Container {
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    frame: PIXI.Graphics;
    button: LobbyActionButton;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any);
}
declare namespace SapphirePackageCard {
    var PILES: number[][][];
}
declare var customizationmenu: {};
declare class CustomizationMenu extends Feature {
    initial: boolean;
    customizationPickers: ItemPicker[];
    display: string;
    rewardToken: any;
    selectedItem: ItemPicker | null;
    weaponStats: any[];
    previewWeaponOverrides: {
        primary: null;
        secondary: null;
    };
    previewEquippedWeaponType: any;
    goldAnimation: boolean;
    ox: number;
    oy: number;
    panelWidth: number;
    panelHeight: number;
    panelRight: number;
    panelLeft: number;
    gold: number;
    background: any;
    headerLine: PIXI.Graphics;
    itemListPanel: PIXI.Point;
    itemListHeight: number;
    previewPanelWidth: number;
    previewPanelHeight: number;
    previewPanel: PIXI.Point;
    footerPanel: PIXI.Point;
    playerContainer: PIXI.Container<PIXI.ContainerChild>;
    weaponContainer: WeaponContainer;
    savedText: PIXI.Text;
    customizationTitle: PIXI.Text;
    summaryText: any;
    errorMessage: PIXI.Text;
    currencyChips: any;
    goldIcon: PIXI.Sprite;
    goldText: any;
    sapphireIcon: PIXI.Sprite;
    sapphireText: any;
    sapphirePanel: SapphirePanel;
    greenSapphireIcon: PIXI.Sprite;
    greenSapphireText: any;
    goldRewardText: PIXI.Text;
    modeTabWidth: number;
    modeTabHeight: number;
    playerCustomizationButton: PIXI.Graphics;
    playerCustomizationLabel: PIXI.Text;
    weaponCustomizationButton: PIXI.Graphics;
    weaponCustomizationLabel: PIXI.Text;
    submitButton: LobbyActionButton;
    showWeapons: Checkbox;
    purchaseButton: LobbyActionButton;
    closeButton: ImgButton;
    rewardButton: LobbyActionButton;
    goldTextMaxWidth: number;
    sapphireTextMaxWidth: number;
    greenSapphireTextMaxWidth: number;
    sapphireTopup: PIXI.Container<PIXI.ContainerChild>;
    sapphireTopupIcon: any;
    errorRewardMessage: PIXI.Text;
    countdownMessage: PIXI.Text;
    previewChrome: PIXI.Graphics;
    previewLabel: any;
    previewHint: any;
    visualizer: Visualizer;
    pickerGuide: PIXI.Graphics;
    guideStart: PIXI.Point;
    guideTarget: PIXI.Point;
    guideLineStyle: {
        color: any;
        width: number;
        alpha: number;
    };
    guideRingStyle: {
        color: any;
        width: number;
    };
    purchasePanel: PurchasePanel;
    itemOverview: ItemOverview;
    hairPicker: ItemPicker;
    beltPicker: ItemPicker;
    legLeftUpperPicker: ItemPicker;
    legRightUpperPicker: ItemPicker;
    legRightLowerPicker: ItemPicker;
    legLeftLowerPicker: ItemPicker;
    torsoPicker: ItemPicker;
    orbPicker: ItemPicker;
    facePicker: ItemPicker;
    armRightUpperPicker: ItemPicker;
    armLeftUpperPicker: ItemPicker;
    armLeftLowerPicker: ItemPicker;
    armRightLowerPicker: ItemPicker;
    extraPicker: ItemPicker;
    colorPicker: ColorPicker;
    customization: any;
    particleContainer: ParticleContainer;
    successFX: CustomizationSuccessFX;
    hoveredPicker: ItemPicker | null | undefined;
    guideDismissed: boolean | undefined;
    guidePicker: any;
    guideX: number | undefined;
    guideY: number | undefined;
    guideStartX: number | undefined;
    guideStartY: number | undefined;
    showRequest: {} | null | undefined;
    activeCustomization: any;
    keepColorPicker: boolean | undefined;
    customizationSaving: boolean | undefined;
    rewardInterval: number | null | undefined;
    constructor();
    layoutLoadoutPickers(): void;
    bindPickerGuides(): void;
    dismissPickerGuide(): void;
    updatePickerGuide(): void;
    parseCustomizationData(a: any): any;
    normalizeOrbCustomization(): void;
    getOrbTint(): any;
    syncColorPickerToOrb(): void;
    show(): Promise<void>;
    showWeaponTab(): Promise<void>;
    updateSummary(): void;
    hide(): void;
    updateVisualizerWeapons(a?: any): void;
    onShowWeaponsChanged(a: any): void;
    migrateWeaponCustomizationKeys(): void;
    onPreviewWeaponSelected(a: any): void;
    onSelectCustomization(a: any): void;
    static IsPurchasable(a: any): boolean;
    updatePurchaseButton(): void;
    isColorPickerTarget(a: any): boolean;
    onColorPickerPointerDownCapture(a: any): void;
    static orbSupportsColor(a: any): boolean;
    openColorPickerForItem(a: any): void;
    closeColorPicker(): boolean;
    onCustomizationSelected(a: any): void;
    static SlotOf(a: any, b?: any): any;
    wearItem /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getWornItems(a: any): any[];
    loadAssetSet(a: any): void;
    updateGearSaveButton(): void;
    createWeaponCustomization(a: any, b: any, c?: {}): {
        id: any;
        texture: any;
        data: any;
        cdata: any;
    };
    onEquipWeaponCustomization(a: any): Promise<void>;
    getWeaponEquipData /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    onDisplayWeaponInProfile(a: any): void;
    displayPurchasePopup(a: any): void;
    onPurchasePanelUpdate(a: any): Promise<void>;
    updateCurrency(a: any): void;
    openSapphirePanel(): void;
    fitCurrencyBalances(): void;
    selectPurchasedCustomization(a: any): boolean;
    reset(): void;
    validateForm(): {
        valid: boolean;
        error: string;
    };
    prepareCustomizationForSubmit(): any;
    onSubmitButtonReleased(): Promise<void>;
    onWeaponSaveButtonReleased(): Promise<void>;
    saveWeaponCustomization(a: any, b?: any): Promise<void>;
    playSuccessParticles(a: any, b?: boolean): void;
    onPurchaseButtonReleased(): void;
    displayLoadingMessage(): void;
    displayCompletedMessage(): void;
    onCompletedButtonReleased(): void;
    onCancelButtonReleased(): void;
    onRewardButtonReleased(): void;
    disableRewardButton(): void;
    enableRewardButton(): void;
    displayLimitReached(): void;
    displayRewardCountdown(): void;
    triggerRewardedBreak(): void;
    claimRewards(): Promise<void>;
    displayRewardDialog(a?: boolean): void;
    update(a?: number): void;
    displayWarning(a?: string): void;
    displayErrorMessage(a: any): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    drawModeTab(a: any, b?: boolean): void;
    highlightModeTab /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateModeTabs(): void;
    createCurrencyBalance /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        icon: PIXI.Sprite;
        text: null;
        color: null;
        currency: any;
        textMaxWidth: number;
    };
    layoutCurrencyBalance(a: any, b: any, c: any, d: any, e?: number): void;
    drawSapphireTopup(a: any): void;
}
declare namespace CustomizationMenu {
    var PLAYER: string;
    var WEAPONS: string;
    var PairedExtras: string[];
    var GOLD_COLOR: number;
    var SAPPHIRE_COLOR: number;
    var FOOTER: {
        padding: number;
        gap: number;
        rowGap: number;
        height: number;
        pillWidth: number;
        topupRoom: number;
    };
}
declare var inputfield: {};
declare class InputField extends PIXI.Container {
    id: any;
    focus: boolean;
    marker: PIXI.Text;
    text: PIXI.Text;
    passwordText: PIXI.Text;
    previousText: string;
    background: PIXI.Graphics;
    focusIndicator: PIXI.Graphics;
    markingColor: any;
    minimal: boolean;
    passwordPaddingX: number;
    textPaddingX: number;
    passwordMode: boolean;
    allowUnicode: boolean;
    filterEnabled: boolean;
    domInput: HTMLInputElement | HTMLTextAreaElement | null;
    composing: boolean;
    compositionStartText: string;
    focusFrame: number | null;
    boundFocusUpdate: () => void;
    focusAncestors: any[];
    onAncestorRemoved: () => void;
    domPosition: {
        x: number;
        y: number;
    };
    filtered: string;
    inversed: boolean;
    mouseOver: boolean;
    noMouse: boolean;
    interactive: boolean;
    maxChars: number;
    boundGlobalPointerInputListener: any;
    boundGlobalInputListener: ((a: any) => void) | null;
    multiline: boolean;
    centerInput: boolean;
    forceUpperCase: boolean;
    forceLowerCase: boolean;
    autoScaleText: boolean;
    autoResize: boolean;
    clipRight: any;
    restingFill: any;
    configuredWidth: number;
    configuredHeight: number;
    boundOnInput: (a: any) => Promise<void>;
    caretBlinkInterval: number | null;
    caretVisible: boolean;
    clipShape: PIXI.Graphics | undefined;
    menuStyle: boolean | undefined;
    constructor(a: any, b?: boolean, c?: number, d?: boolean);
    onInput(a: any): Promise<void>;
    applyInput /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    preProcessInput(a: any): string;
    isFiltered(a: any): boolean;
    setFilter /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setUnicodeFilter(a: any): void;
    createDOMInput(): void;
    onDOMInput(): void;
    updateDOMInputPosition(): void;
    updateFocusedInput(): void;
    destroy(a: any): void;
    onMouseDown(a: any): void;
    onGlobalMouseDown(a: any): void;
    setFocus(a: any): void;
    setPassword(a: any): void;
    onMouseOver(a: any): void;
    onMouseOut(a: any): void;
    setMaxChars(a: any): void;
    setMultiline(a?: boolean): void;
    setClipped(a: any): void;
    setText(a: any): void;
    getText(): string;
    setDimensions(a: any, b: any, c?: boolean): void;
    refreshBackground(): void;
    setMenuStyle(): void;
    setTextStyle(a: any): void;
    setFontSize(a: any): void;
    layoutInputContent(): void;
    updateCaretPosition(): void;
    startCaretBlink(): void;
    stopCaretBlink(): void;
    focusAdjacentInput(a?: boolean): void;
    static isFocusable(a: any): boolean;
    static isOnStage(a: any): boolean;
    hideBorders(): void;
    markNone(): void;
    markValid(): void;
    markInvalid(): void;
}
declare namespace InputField {
    var SUBMIT: string;
    var FOCUS: string;
    var PASSWORD_CHARACTER: string;
    var CHANGE: string;
    var TAB: number;
    var RegisteredFields: any[];
    var PASSWORD_CHARS: string;
}
declare var pvpclient: {};
declare class PVPClient extends EventDispatcher {
    connectionTimeout: number | null;
    role: any;
    socket: WebSocket | null;
    allowNextAttempt: boolean;
    server: any;
    constructor();
    setServer(a: any): void;
    connect(): boolean;
    disconnect(): void;
    onOpen(a: any): void;
    onError(a: any): void;
    onMessage(a: any): void;
    onClose(a: any): void;
    emit(a: any): void;
    isConnected(): boolean;

    mapID: any;}
declare namespace PVPClient {
    var compress: (a: any) => string;
    var decompress: (a: any) => any;
    var unpackGameData: (a: any) => {
        t: string;
        d: any;
    };
    var SendBuffer: Uint8Array<ArrayBuffer>;
    var Decoder: TextDecoder;
    var Encoder: TextEncoder;
    var CONNECT: string;
    var DISCONNECT: string;
    var AUTH_FAILED: string;
    var SERVER_FULL: string;
    var CONNECTION_ERROR: string;
    var CODE_AUTH_FAILED: number;
    var CODE_MAX_CLIENTS: number;
    var CODE_DUPLICATE_CLIENT: number;
    var CODE_CHAT_SPAM: number;
    var CODE_BANNED: number;
    var REASON_IP_BANNED: string;
    var CODE_REPLACED: number;
    var ROLE_CHAT: string;
    var CHAT_JOIN: number;
    var CHAT_LEAVE: number;
    var CHAT_MESSAGE: number;
    var CHAT_NOTICE: number;
    var CHAT_CLOSED: number;
    var CHAT_LOBBIES: number;
    var CHAT_PRESENCE: number;
    var CHAT_HISTORY: number;
    var CHAT_REPORT: number;
    var GAME_LOBBY_CREATE: number;
    var GAME_LOBBY_STATE: number;
    var GAME_LOBBY_JOIN: number;
    var GAME_LOBBY_LEAVE: number;
    var GAME_LOBBY_CONFIG: number;
    var GAME_LOBBY_ASSIGN: number;
    var GAME_LOBBY_INVITE: number;
    var GAME_LOBBY_INVITATION: number;
    var GAME_LOBBY_INVITE_REPLY: number;
    var GAME_LOBBY_START: number;
    var GAME_LOBBY_NOTICE: number;
    var GAME_LOBBY_INVITE_CANCEL: number;
    var GAME_LOBBY_KICK: number;
    var MATCH: number;
    var MATCH_REGISTERED: number;
    var MATCH_CREATED: number;
    var MATCH_ERROR: number;
    var MATCH_SEARCH: number;
    var MATCH_CANCEL: number;
}
declare var socialui: {};
declare class SocialUI {
    static px(a: any, b?: number): number;
    static text(a: any, b: any, c: any, d?: any, e?: number): any;
    static place(a: any, b: any, c: any, d?: number): any;
    static fit /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static drawSurface /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    static isWithin /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static makeDraggable(a: any): void;
    static hoverSound(): void;
    static clickSound(): void;
}
declare namespace SocialUI {
    var Surface: number;
    var SurfaceAlpha: number;
    var Colors: {
        message: number;
        time: number;
        system: number;
        live: number;
        idle: number;
    };
}
declare class SocialIconButton extends PIXI.Container {
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    icon: any;
    tintColor: any;
    enabled: boolean;
    hovered: boolean;
    constructor(a: any, b: any, c?: any, d?: any);
    setTint(a: any): void;
    setEnabled(a: any): void;
    draw(): void;
}
declare namespace SocialIconButton {
    var CLICK: string;
}
declare class SocialButton extends PIXI.Container {
    unit: any;
    buttonHeight: any;
    accent: boolean;
    eventMode: string;
    cursor: string;
    background: PIXI.Graphics;
    label: any;
    hovered: boolean;
    enabled: boolean;
    buttonWidth: any;
    hitArea: PIXI.IHitArea | null | undefined;
    constructor(a: any, b?: {});
    setText(a: any): void;
    setEnabled(a: any): void;
    draw(): void;
}
declare namespace SocialButton {
    var CLICK: string;
}
declare class SocialSearchField extends PIXI.Container {
    field: InputField;
    placeholder: any;
    clearButton: SocialIconButton;
    value: string;
    constructor(a: any, b?: any, c?: any);
    update(): void;
    clear(): void;
}
declare namespace SocialSearchField {
    var HEIGHT: number;
    var CHANGE: string;
}
declare class SocialRow {
    static bind(a: any, b: any, c: any, d?: any): void;
}
declare class SocialHeader extends PIXI.Container {
    headerWidth: any;
    headerHeight: any;
    unit: number;
    rightInset: number;
    title: any;
    status: any;
    dot: PIXI.Graphics;
    constructor(a: any, b: any, c?: number);
    setTitle(a: any): void;
    setStatus(a: any, b?: any): void;
}
declare class SocialPopup extends PIXI.Container {
    eventMode: string;
    background: PIXI.Graphics;
    rows: any[];
    dismissed: any;
    owner: any;
    popupWidth: number | undefined;
    popupHeight: number | undefined;
    constructor();
    dismiss(a: any): void;
    isOpenFor(a: any): boolean;
    open(a: any, b: any, c: any, d: any, e: any, f: any, g?: any): void;
    choose(a: any): void;
    close(): void;
}
declare namespace SocialPopup {
    var CLOSED: string;
}
declare class SocialPopupRow extends PIXI.Container {
    item: any;
    confirming: boolean;
    eventMode: string;
    cursor: string;
    tintColor: any;
    background: PIXI.Graphics;
    icon: any;
    label: any;
    contentWidth: any;
    rowWidth: any;
    hitArea: PIXI.IHitArea | null | undefined;
    constructor(a: any, b?: any);
    setWidth(a: any): void;
    paint(a: any): void;
}
declare namespace SocialPopupRow {
    var HEIGHT: number;
}
declare class SocialTabBar extends PIXI.Container {
    barWidth: any;
    barHeight: any;
    tabs: any[];
    selected: any;
    line: PIXI.Graphics;
    underline: PIXI.Graphics;
    constructor(a: any, b?: any);
    setTabs(a: any): void;
    select(a: any): void;
    tab(a: any): any;
    setBadge /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace SocialTabBar {
    var SELECT: string;
}
declare class SocialBadge extends PIXI.Container {
    eventMode: string;
    shape: PIXI.Graphics;
    label: any;
    constructor();
    setCount(a: any): void;
}
declare class SocialTab extends PIXI.Container {
    id: any;
    hovered: boolean;
    active: boolean;
    badgeCount: number;
    eventMode: string;
    cursor: string;
    icon: any;
    label: any;
    tabWidth: any;
    badge: SocialBadge;
    constructor({ id: a, icon: b, label: c }: {
        icon: any;
        id: any;
        label: any;
    }, d?: any);
    setActive(a: any): void;
    setBadge(a: any): void;
    draw(): void;
}
declare var socialchat: {};
declare class SocialChat {
    static privateLobby /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    static isPrivate(a: any): boolean;
    static partnerOf /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static logName(a: any): string;
    static formatDateTime(a: any): string;
    static formatShortTime(a: any, b?: number): string;
}
declare namespace SocialChat {
    var MONTHS: string[];
}
declare class SocialChatConnection extends PIXI.EventEmitter {
    expectClose: boolean;
    active: boolean;
    stableTimeout: number | null;
    retryTimeout: number | null;
    retryDelay: number;
    failures: number;
    closeReason: any;
    closeCode: any;
    refused: boolean;
    client: PVPClient;
    constructor();
    start(): void;
    stop(): void;
    retry(): void;
    clearFailures(): void;
    connect(): void;
    schedule(a: any): void;
    isConnected(): boolean;
    send(a: any): boolean;
    onConnect(): void;
    onDisconnect(a: any): void;
}
declare namespace SocialChatConnection {
    var EVENTS: number[];
    var NO_RECONNECT: number[];
    var RETRY_MIN_MS: number;
    var RETRY_MAX_MS: number;
    var STABLE_MS: number;
}
declare var chatpanel: {};
declare class ChatMessageList extends PIXI.Container {
    unit: number;
    listWidth: any;
    listHeight: any;
    linkNames: boolean;
    topInset: number;
    messages: any[];
    scrollOffset: number;
    headerHeight: number;
    groupGap: number;
    lineGap: number;
    trackWidth: number;
    contentWidth: number;
    flagSize: number;
    textWidth: number;
    dragStep: number;
    styles: {
        message: PIXI.TextStyle;
        system: PIXI.TextStyle;
        sender: PIXI.TextStyle;
        time: PIXI.TextStyle;
    };
    surface: PIXI.Container<PIXI.ContainerChild>;
    dragPointerId: any;
    rows: any[];
    freeRows: any[];
    indicator: PIXI.Graphics;
    dragY: any;
    constructor(a: any, b: any, c?: number, d?: boolean);
    static measureHeight /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    setMessages(a: any): void;
    add(a: any): void;
    merge(a: any): void;
    static merge /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    trim(): void;
    setTopInset(a: any): void;
    startsGroup(a: any): boolean;
    measure(a: any): any;
    gapBefore(a: any): number;
    blockHeight(a: any): any;
    maxScrollOffset(): number;
    render(): void;
    bind(a: any): any;
    release(a: any): void;
    createRow(): PIXI.Container<PIXI.ContainerChild>;
    markReported(a: any): void;
    scrollBy(a: any): void;
    scrollToBottom(): void;
    drawIndicator(a: any): void;
    onDragStart(a: any): void;
    onDragMove(a: any): void;
    onDragEnd(a: any): void;
}
declare namespace ChatMessageList {
    var SENDER: string;
    var PRESS: string;
    var REPORT: string;
    var MAX_MESSAGES: number;
    var GROUP_MS: number;
}
declare class ChatComposer extends PIXI.Container {
    unit: any;
    composerWidth: any;
    send: any;
    mayFocus: any;
    enabled: boolean;
    field: InputField;
    placeholder: any;
    emojiButton: SocialIconButton;
    sendButton: SocialIconButton;
    picker: EmojiPicker | null;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any);
    setPlaceholder(a: any): void;
    setEnabled(a: any): void;
    setText(a: any): void;
    submit(a: any): void;
    update(): void;
    togglePicker(): void;
    closePicker(): void;
    dismissPicker(a: any): void;
    insert(a: any): void;
    blur(): void;
}
declare namespace ChatComposer {
    var HEIGHT: number;
    var MAX_LENGTH: number;
    var PICKER: string;
}
declare class EmojiPicker extends PIXI.Container {
    pickerWidth: number;
    pickerHeight: number;
    eventMode: string;
    constructor(a: any);
}
declare namespace EmojiPicker {
    var SELECT: string;
    var COLUMNS: number;
    var EMOJI: string[];
}
declare class ChatConnectionBanner extends PIXI.Container {
    unit: any;
    bannerWidth: any;
    bannerHeight: number;
    eventMode: string;
    background: PIXI.Graphics;
    dot: PIXI.Graphics;
    label: any;
    button: SocialButton;
    key: any;
    constructor(a: any, b?: any);
    show(a: any): void;
}
declare namespace ChatConnectionBanner {
    var ACTION: string;
    var Tones: {
        warning: {
            color: number;
            fill: number;
        };
        danger: {
            color: number;
            fill: number;
        };
        neutral: {
            color: number;
            fill: number;
        };
    };
}
declare class ChatPanel extends PIXI.Container {
    connection: any;
    unit: number;
    panelWidth: any;
    panelHeight: any;
    active: boolean;
    joined: any;
    lobby: any;
    online: number;
    members: Map<any, any>;
    header: SocialHeader;
    viewTop: number;
    view: ChatMessageList;
    banner: ChatConnectionBanner;
    composer: ChatComposer;
    eventMode: string;
    wheelListener: (k: any) => void;
    constructor(a: any, { width: b, height: c, inputId: d, unit: e, linkNames: f, headerInset: g, }: {
        headerInset?: number | undefined;
        height: any;
        inputId: any;
        linkNames?: boolean | undefined;
        unit?: number | undefined;
        width: any;
    });
    static messageKey /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    title(): string;
    open(): void;
    close(): void;
    closePopups(): void;
    enableWheel(): void;
    leave(): void;
    onConnect(): void;
    onDisconnect(): void;
    onBannerAction(): void;
    canSend(): any;
    connectionNotice(): {
        text: string;
        tone: string;
        action: string | null;
    } | null;
    updateConnection(): void;
    updateHeader(): void;
    onJoined(a: any): void;
    onPresence(a: any): void;
    onClosed(a: any): void;
    remember(a: any): void;
    submit(a: any): boolean;
    restore({ lobby: a, text: b }: {
        lobby: any;
        text: any;
    }): void;
    reportMessage(a: any, b?: any): void;
    onChatMessage(a: any): void;
    entry({ id: a, name: b, message: c, ts: d, mid: e }: {
        id: any;
        message: any;
        mid: any;
        name: any;
        ts: any;
    }): {
        id: any;
        name: string;
        text: string;
        ts: any;
        key: string;
        mid: any;
        reportable: boolean;
    };
    onHistory(a: any): void;
    historyEntries(a: any): any;
    onNotice(a: any): void;
    addSystemMessage(a: any, b?: boolean): void;
}
declare namespace ChatPanel {
    var PLAYER: string;
    var RETRY_AFTER: number;
    var Refusals: {
        [PVPClient.CODE_AUTH_FAILED]: string;
        [PVPClient.CODE_DUPLICATE_CLIENT]: string;
        [PVPClient.CODE_CHAT_SPAM]: string;
        [PVPClient.CODE_BANNED]: string;
        [PVPClient.CODE_REPLACED]: string;
    };
}
declare var gamelobby: {};
declare class GameLobbyClient extends PIXI.EventEmitter {
    connection: any;
    state: any;
    lobby: any;
    password: string;
    configTimeout: number | null;
    pendingConfig: any;
    invitations: any[];
    constructor(a: any);
    static ownId(): string;
    isActive(): boolean;
    isHost(): boolean;
    ownMember(): any;
    send(a: any): boolean;
    create /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    join(a: any, b?: string, c?: any): boolean;
    leave(): void;
    sendConfig(a: any): void;
    assign /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    kick(a: any): void;
    invite(a: any): void;
    start /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    acceptInvitation(a: any): boolean;
    declineInvitation(a: any): void;
    roster(): any;
    reset(): any;
    onConnect(): void;
    onState(a: any): void;
    onLeave(a: any): void;
    onStart(a: any): void;
    onNotice(a: any): void;
    onInvitation(a: any): void;
    removeInvitation(a: any, b?: boolean): void;
}
declare namespace GameLobbyClient {
    var STATE: string;
    var LEFT: string;
    var NOTICE: string;
    var START: string;
    var INVITATIONS: string;
    var CONFIG_DELAY_MS: number;
    var SPECTATOR: number;
    var MAX_SPECTATORS: number;
    var TEAM_MODES: string[];
    var LEAVE_REASONS: {
        "host-left": string;
        kicked: string;
        left: string;
        started: string;
    };
}
declare class GameLobbyChatPanel extends ChatPanel {
    constructor(a: any, b?: any, c?: any, d?: any);
    title(): string;
    setLobby(a: any): void;
    reset(): void;
    onJoined(a: any): void;
    onNotice(a: any): void;
}
declare class LobbyInvitationBanner extends PIXI.Container {
    lobbyClient: any;
    eventMode: string;
    background: PIXI.Graphics;
    text: PIXI.Text;
    countText: PIXI.Text;
    acceptButton: ProfileActionButton;
    declineButton: ProfileActionButton;
    expiryTimer: number | null;
    constructor(a: any);
    current(): any;
    update(): void;
    onAccept(): void;
    onDecline(): void;
}
declare namespace LobbyInvitationBanner {
    var WIDTH: number;
    var ACCEPT: string;
}
declare var socialwindows: {};
declare class GoldWindow extends PIXI.Container {
    id: any;
    title: any;
    closeButton: SocialIconButton;
    message: any;
    inputField: InputField;
    sendButton: SocialButton;
    constructor();
    load(a: any): void;
    setMessage(a: any, b?: any): void;
    onSubmitGold(a: any): Promise<void>;
}
declare namespace GoldWindow {
    var WIDTH: number;
    var HEIGHT: number;
    var CLOSE: string;
}
declare class ChatWindow extends ChatPanel {
    id: any;
    closeButton: SocialIconButton;
    constructor(a: any);
    title(): any;
    isShowing(a: any): boolean;
    loadConversation(a: any): void;
    onConnect(): void;
    canSend(): any;
    updateHeader(): void;
    onChatMessage(a: any): void;
    receive /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onHistory(a: any): void;
    onNotice(a: any): void;
}
declare namespace ChatWindow {
    var WIDTH: number;
    var HEIGHT: number;
    var CLOSE: string;
    var UNREAD_CHANGED: string;
    var Conversations: {};
    var Conversation: (a: any) => any;
    var trim: (a: any) => void;
}
declare var lobbychat: {};
declare class LobbyChatPanel extends ChatPanel {
    lobby: string;
    stayJoined: boolean;
    wantConnected: boolean;
    histories: Map<any, any>;
    lobbies: {
        id: string;
        population: null;
    }[];
    arrow: any;
    channelButton: PIXI.Container<PIXI.ContainerChild>;
    optionsButton: SocialIconButton;
    popup: SocialPopup;
    constructor(a: any, b?: any, c?: any);
    static label(a: any): any;
    title(): any;
    open(): void;
    closePopups(): void;
    reset(): void;
    history(a: any): any;
    onConnect(): void;
    connectionNotice(): {
        text: string;
        tone: string;
        action: string | null;
    } | null;
    onBannerAction(): void;
    join(a: any): void;
    connectChannel(): void;
    disconnectChannel(): void;
    switchLobby(a: any): void;
    onJoined(a: any): void;
    onLobbies(a: any): void;
    onClosed(a: any): void;
    togglePopup(a: any): void;
    openPopup(a: any): void;
    updateHeader(): void;
}
declare namespace LobbyChatPanel {
    var DEFAULT_LOBBY: string;
    var RESERVED_LOBBIES: string[];
    var LABELS: {
        lobby: string;
        "lobby-eu": string;
        "lobby-us": string;
        "lobby-as": string;
    };
}
declare var clanpanel: {};
declare class ClanChatPanel extends ChatPanel {
    unread: number;
    constructor(a: any, b?: any, c?: any);
    static clanLobby(a: any): string | null;
    title(): any;
    setClan(a: any): void;
    open(): void;
    onConnect(): void;
    onChatMessage(a: any): void;
    setUnread(a: any): void;
}
declare namespace ClanChatPanel {
    var UNREAD: string;
}
declare class ClanPanel extends PIXI.Container {
    panelWidth: any;
    clanLink: PIXI.Container<PIXI.ContainerChild>;
    crest: ClanCrest;
    nameText: any;
    statusDot: PIXI.Graphics;
    statusText: any;
    manageButton: SocialButton;
    list: SocialMemberList;
    browseButton: SocialButton;
    members: any;
    clanId: any;
    constructor(a: any, b?: any);
    setClan(a: any): void;
    updateStatus(): void;
    setMembers(a: any): void;
    setError(): void;
    static activityOf(a: any): any;
}
declare namespace ClanPanel {
    var CLAN: string;
    var MANAGE: string;
    var BROWSE: string;
    var ACTIVITIES: {
        playing: {
            label: string;
            order: number;
        };
        menu: {
            label: string;
            order: number;
        };
        offline: {
            label: string;
            order: number;
        };
    };
}
declare class SocialMemberList extends ClanMemberList {
    constructor(a: any, b?: any);
    static sortByPresence(a: any): any[];
    show /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace SocialMemberList {
    var PROFILE: string;
    var MESSAGE: string;
    var INVITE: string;
    var ADD: string;
}
declare class SocialMemberRow extends PIXI.Container {
    member: any;
    avatarReady: boolean;
    avatarView: PIXI.Sprite;
    messageButton: any;
    inviteButton: any;
    addButton: any;
    nameLabel: any;
    activityLabel: any;
    constructor(a: any, b?: any, c?: any);
    setAvatar(a: any): void;
}
declare var socialmenu: {};
declare class SocialMenu extends Feature {
    down: boolean;
    dragging: boolean;
    autoCollapsed: boolean;
    collapsed: boolean;
    oy: number;
    ox: number;
    mode: any;
    pointerInside: boolean;
    openChatOnAdd: boolean;
    friendsRequest: number;
    joiningFriend: boolean;
    invitationsLoaded: number;
    clanRequest: number;
    invitationsRequest: number;
    pendingInvite: {
        id: any;
        name: any;
        time: number;
    } | null;
    invitedAt: number;
    refreshInterval: number | null;
    interactive: boolean;
    shadow: PIXI.Graphics;
    surface: PIXI.Graphics;
    titleLabel: any;
    minimizeButton: SocialIconButton;
    tabs: SocialTabBar;
    content: PIXI.Container<PIXI.ContainerChild>;
    chatConnection: SocialChatConnection;
    lobbyChat: LobbyChatPanel;
    clanChat: ClanChatPanel;
    friendsPanel: FriendsPanel;
    friendList: ClanScrollList;
    friends: any[];
    invitationList: ClanScrollList;
    clanPanel: ClanPanel;
    views: {
        [SocialMenu.MODE_CHAT]: LobbyChatPanel;
        [SocialMenu.MODE_FRIENDS]: FriendsPanel;
        [SocialMenu.MODE_INVITATIONS]: ClanScrollList;
        [SocialMenu.MODE_CLAN_MEMBERS]: ClanPanel;
        [SocialMenu.MODE_CLAN_CHAT]: ClanChatPanel;
    };
    popup: SocialPopup;
    toast: SocialToast;
    gameLobby: GameLobbyClient;
    invitationBanner: LobbyInvitationBanner;
    collapseButton: SocialMenuToggleButton;
    chatWindow: ChatWindow;
    goldWindow: GoldWindow;
    dragPointerId: number | undefined;
    clanChatTab: any;
    constructor();
    get panelHeight(): number;
    bindPointer(): void;
    moveTo /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static bottomRight(a?: number, b?: number): any;
    repositionForGame(): void;
    positionCollapsedGameButton(a?: any): void;
    repositionForMenu(): void;
    rememberCollapsed(): void;
    static startsCollapsed(): boolean;
    collapseMenu(a?: boolean, b?: boolean): void;
    resize(a: any, b: any, c?: boolean): void;
    drawMenuBackground(): void;
    enableWheel(): void;
    onAdded(): void;
    stopRefreshing(): void;
    autoRefresh(): void;
    show(): void;
    showDefaultTab(): void;
    hide(): void;
    update(): void;
    openTab(a: any): void;
    openLobbyChat(): void;
    closePopups(): void;
    refresh(): void;
    static ownClan(): {
        id: number;
        name: any;
        role: any;
    } | null;
    updateClan(): void;
    notify(a: any, b?: boolean): void;
    loadFriends(): Promise<void>;
    setFriends(a: any): void;
    showFriends(a?: boolean): void;
    joinFriend(a: any): Promise<void>;
    updateUnreadMarker(a: any): void;
    showPlayerMenu(a: any, b: any, c?: string): void;
    playerActions(a: any): {
        label: string;
        icon: string;
        action: () => boolean;
    }[];
    addFriend(a: any): Promise<void>;
    unfriend(a: any): Promise<void>;
    inviteToClan(a: any): Promise<void>;
    showGoldForm(a: any): void;
    canInvite(): boolean;
    inviteToLobby({ id: a, name: b }: {
        id: any;
        name: any;
    }): void;
    sendPendingInvite(): void;
    onLobbyNotice(a: any): void;
    loadInvitations(): Promise<void>;
    answerInvitation /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): Promise<void>;
    loadClanMembers(): Promise<void>;
    loadTransferNotices(): Promise<void>;
    showChat(a: any): void;
    closeChat(): void;
    static fetch(a: any): Promise<any>;
    static request(a: any): Promise<{
        success: boolean;
        error?: undefined;
    } | {
        success: boolean;
        error: string;
    }>;
    static replaceRows /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static sortFriends(a: any): any;
    static filterFriends /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static isFriendOnline(a: any): boolean;
    static isCurrentGame(a: any): boolean;
    static canJoin(a: any): boolean;
    static joinProblem(a: any): string | null;
}
declare namespace SocialMenu {
    var MANAGE_CLAN: string;
    var CREATE_LOBBY: string;
    var UNFRIENDED: string;
    var JOIN_FRIEND: string;
    var MODE_CHAT: string;
    var MODE_FRIENDS: string;
    var MODE_INVITATIONS: string;
    var MODE_CLAN_MEMBERS: string;
    var MODE_CLAN_CHAT: string;
    var TABS: {
        id: string;
        icon: string;
        label: string;
    }[];
    var WIDTH: number;
    var HEIGHT: number;
    var PAD: number;
    var MARGIN: number;
    var TAB_TOP: number;
    var CONTENT_TOP: number;
    var ROW_HEIGHT: number;
    var REFRESH_MS: number;
    var INVITATIONS_REFRESH_MS: number;
    var PENDING_INVITE_MS: number;
    var INVITE_NOTICES: string[];
    var MODE_GAME: boolean;
    var COLLAPSED_KEY: string;
    var BUTTON_SIZE: number;
    var MENU_BUTTON_SCALE: number;
    var GAME_BUTTON_SCALE: number;
    var GAME_BUTTON_MARGIN: number;
    var OnlineColor: number;
    var OnlineSeconds: number;
    var IgnoreWheel: () => void;
    var Friends: {};
    var Contexts: {};
    var NameOrder: Intl.Collator;
    var rememberFriends: (a: any) => void;
    var statusDotContext: (a: any) => any;
    var isOnline: (a: any) => boolean;
}
declare class SocialMenuToggleButton extends PIXI.Container {
    hovered: boolean;
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    icon: PIXI.Graphics;
    constructor();
    draw(): void;
}
declare class SocialToast extends PIXI.Container {
    toastWidth: any;
    toastHeight: number;
    eventMode: string;
    background: PIXI.Graphics;
    label: any;
    timer: number | null;
    constructor(a: any);
    show /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace SocialToast {
    var DURATION_MS: number;
}
declare class FriendsPanel extends PIXI.Container {
    search: SocialSearchField;
    list: ClanScrollList;
    constructor(a: any, b?: any);
    close(): void;
}
declare class FriendRow extends PIXI.Container {
    friend: any;
    statusDot: PIXI.Graphics;
    menuButton: any;
    messageButton: any;
    joinButton: SocialButton | undefined;
    inviteButton: any;
    statusLabel: any;
    nameLabel: any;
    badge: SocialBadge;
    constructor(a: any, b?: any);
    setUnread(a: any): void;
}
declare namespace FriendRow {
    var PROFILE: string;
    var MESSAGE: string;
    var INVITE: string;
    var JOIN: string;
    var MENU: string;
}
declare class InvitationRow extends PIXI.Container {
    declineButton: SocialButton;
    acceptButton: SocialButton;
    nameLabel: any;
    detailLabel: any;
    constructor(a: any, { name: b, detail: c, icon: d, open: e }: {
        detail: any;
        icon: any;
        name: any;
        open: any;
    });
    setEnabled(a: any): void;
}
declare namespace InvitationRow {
    var ANSWER: string;
}
declare var newsmenu: {};
declare class NewsMenu extends Feature {
    panelWidth: number;
    panelHeight: number;
    newsPanelX: number;
    newsPanelY: number;
    newsPanelWidth: number;
    newsPanelHeight: number;
    newsListX: number;
    newsListY: number;
    newsListWidth: number;
    newsListHeight: number;
    page: number;
    pageSize: number;
    totalPages: number;
    totalItems: number;
    loadError: boolean;
    loading: boolean;
    newsContentHeight: number;
    pageRequestId: number;
    background: any;
    newsPanel: any;
    headerLine: PIXI.Graphics;
    closeButton: ImgButton;
    newsTitle: PIXI.Text;
    newsItemContainerMask: PIXI.Graphics;
    newsItemContainer: PIXI.Container<PIXI.ContainerChild>;
    newsScrollbar: NewsScrollbar;
    previousPageButton: ProfileActionButton;
    nextPageButton: ProfileActionButton;
    pageLabel: PIXI.Text;
    constructor();
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    show(): Promise<void>;
    loadPage(a: any): Promise<void>;
    renderNews(a: any): void;
    centerPageLabel(): void;
    updatePaginationControls(): void;
    hide(): void;
}
declare namespace NewsMenu {
    var drawScrollbar: (a: any, b?: any) => void;
    var plainText: (a: any) => string;
}
declare class NewsItem extends PIXI.Container {
    background: PIXI.Graphics;
    dateBadge: PIXI.Graphics;
    dateText: PIXI.Text;
    title: PIXI.Text;
    message: PIXI.Text;
    itemHeight: number;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any);
}
declare class NewsScrollbar extends PIXI.Container {
    start: number;
    h: any;
    trackTop: number;
    thumbHeight: number;
    trackHeight: number;
    contentHeight: number;
    thumbTravel: number;
    viewportHeight: any;
    ratio: number;
    maxScroll: number;
    scrolling: boolean;
    dragOffset: number;
    scrollBar: PIXI.Graphics;
    scrollButton: PIXI.Graphics;
    interactive: boolean;
    hitArea: PIXI.Rectangle;
    scrollPointerId: number;
    wheelListener: (c: any) => void;
    scrollable: boolean | undefined;
    constructor(a: any, b?: number);
    enableWheel(): void;
    disableWheel(): void;
    pointerY(a: any): any;
    stopScrolling(): void;
    setMetrics /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    drawThumb(): void;
    clampRatio(a: any): number;
    updateThumbPosition(): void;
    setRatio(a: any, b?: boolean): void;
    setThumbY(a: any): void;
    scrollByPixels(a: any): void;
    reset(): void;
}
declare namespace NewsScrollbar {
    var SCROLL: string;
}
declare var customizationcatalog: {};
declare class CustomizationCatalog {
    static Load(a?: boolean): any;
    static Refresh(a?: number): void;
    static Ready(a?: number): Promise<any>;
    static IsCompact(a: any): boolean;
    static Expand(a: any): any;
}
declare namespace CustomizationCatalog {
    var Items: any;
    var Loading: any;
    var READY_TIMEOUT_MS: number;
    var RefreshedAt: number;
    var REFRESH_INTERVAL_MS: number;
}
declare var pvpmenu: {};
declare class PVPMenu extends Feature {
    panelWidth: number;
    panelHeight: number;
    background: any;
    startCount: number;
    initializingMatch: boolean;
    startingMatch: boolean;
    findingMatch: boolean;
    errorState: boolean;
    disconnectTimeout: number | null;
    startInterval: number | null;
    searchStart: number;
    searchSeconds: number;
    pvpTitle: PIXI.Text;
    pvpDesc: any;
    closeButton: ImgButton;
    rulesButton: LobbyActionButton;
    statusIcon: any;
    loadingText: any;
    matchButton: LobbyActionButton;
    cancelButton: LobbyActionButton;
    rulesPanel: PVPRulesPanel;
    regionList: Dropdown | undefined;
    arenaPanel: any;
    shadow1: PIXI.Graphics | undefined;
    shadow2: PIXI.Graphics | undefined;
    visualizer1: Visualizer | undefined;
    visualizer2: Visualizer | undefined;
    opponentGlow: PIXI.Graphics | undefined;
    opponentSilhouette: Thumbnail | undefined;
    plate1: PIXI.Container<PIXI.ContainerChild> | undefined;
    plate2: PIXI.Container<PIXI.ContainerChild> | undefined;
    centerX: any;
    centerY: number | undefined;
    vsText: PIXI.Text | undefined;
    particleContainer: ParticleContainer | undefined;
    findingTime: number | undefined;
    findingEmission: number | undefined;
    fxEmission: number | undefined;
    fxCounter: number | undefined;
    searchTrail: {
        tex: string;
        ttl: number;
        s: number;
        vs: number;
        core: {
            scale: number;
        };
    } | undefined;
    searchEmber: {
        tex: string;
        ttl: number;
        s: number;
        vs: number;
        vr: number;
    } | undefined;
    searchFlash: {
        tex: string;
        ttl: number;
        s: number;
        vs: number;
    } | undefined;
    searchSpark: {
        tex: string;
        ttl: number;
    } | undefined;
    counterText: PIXI.Text | undefined;
    selectedRegion: any;
    constructor();
    createRegionList(): void;
    createArena(a: any): void;
    createShadow /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Graphics;
    createPlate(a: any): PIXI.Container<PIXI.ContainerChild>;
    setPlate(a: any, b: any, c: any, d?: any): void;
    showIdle(): void;
    showUnknownOpponent(): void;
    displayRules(): void;
    hideRules(): void;
    toggleRules(): void;
    hide(): void;
    show(): Promise<void>;
    update(a?: number): void;
    updateShadow /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    spawnMatchBurst(): void;
    spawnSearchTrails(): void;
    spawnSearchBurst(a: any, b: any, c?: number): void;
    displayMatch(a: any): void;
    showCount(): void;
    onStartCount(a: any): void;
    onRegionListSelect(a: any): void;
    onMatchButtonReleased(): void;
    attemptConnect(): void;
    onCancelButtonReleased(): void;
    onPVPClientConnect(): void;
    startSearchTime(): void;
    updateSearchTime(a?: boolean): void;
    setLoadingText(a: any, b?: string): void;
    layoutStatus(): void;
    onPVPClientDisconnect(a: any): void;
    onPVPConnectionError(): void;
    static isLevelTooLow(): boolean;
}
declare namespace PVPMenu {
    var LEVEL_NOTICE: string;
    var FACTS: string[][];
    var TONES: {
        muted: string;
        active: string;
        success: string;
        notice: string;
        error: string;
    };
    var LAYOUT: {
        width: number;
        height: number;
        top: number;
        x: number;
        contentWidth: number;
        toolbarY: number;
        toolbarHeight: number;
        arenaY: number;
        arenaHeight: number;
        characterSize: number;
        feet: number;
        plateWidth: number;
        statusY: number;
        buttonY: number;
        buttonWidth: number;
        buttonHeight: number;
    };
}
declare class PVPRulesPanel extends PIXI.Container {
    constructor();
    createRule /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): PIXI.Container<PIXI.ContainerChild>;
}
declare namespace PVPRulesPanel {
    var width: number;
    var height: number;
    var padding: number;
    var columnGap: number;
    var rowHeight: number;
    var RULES: string[][];
}
declare var tournamentmenu: {};
declare class TournamentMenu extends Feature {
    panelWidth: number;
    panelHeight: number;
    background: any;
    title: any;
    availabilityBadge: PIXI.Graphics;
    availabilityLabel: any;
    eventBadge: PIXI.Container<PIXI.ContainerChild>;
    closeButton: ImgButton;
    statusDot: PIXI.Graphics;
    statusLabel: any;
    currentButton: ProfileActionButton;
    tab: string;
    tabs: any[];
    tabNames: string[];
    viewTop: number;
    view: PIXI.Container<PIXI.ContainerChild>;
    viewWidth: number;
    viewHeight: number;
    clip: PIXI.Graphics;
    content: PIXI.Container<PIXI.ContainerChild>;
    invitationPanel: PIXI.Container<PIXI.ContainerChild>;
    verticalScroll: PIXI.Container<PIXI.ContainerChild>;
    footer: any;
    visibility: () => void;
    request: number;
    scrollY: number;
    revisions: {};
    clocks: any[];
    selectedSeries: any;
    confirming: boolean | undefined;
    focusBracket: boolean | undefined;
    selectedTournament: any;
    tournament: any;
    participation: any;
    loaded: boolean | undefined;
    panned: boolean | undefined;
    pan: {
        pointerId: number;
        y: number;
        scrollY: number;
    } | null | undefined;
    scrollDrag: {
        bar: PIXI.Container<PIXI.ContainerChild>;
        pointerId: number;
        offset: number;
    } | null | undefined;
    socket: PVPClient | undefined;
    connectionEverOpened: boolean | undefined;
    connectionConnecting: boolean | undefined;
    connectionExpectedClose: boolean | undefined;
    connectionError: string | null | undefined;
    socketAccount: string | undefined;
    presenceState: any;
    liveTournamentId: any;
    seriesActive: any;
    invitation: any;
    announcedInvitation: any;
    connectionStatus: string | undefined;
    status: any;
    statusTone: string | null | undefined;
    statusUntil: number | null | undefined;
    eligibility: any;
    record: any;
    eligibilityAt: number | undefined;
    launched: any;
    opened: boolean | undefined;
    timer: number | null | undefined;
    ticker: number | null | undefined;
    recheckEligibility: boolean | undefined;
    refreshQueued: boolean | undefined;
    loading: boolean | undefined;
    tournamentsEnabled: boolean | undefined;
    eligibilityFor: any;
    rules: any;
    loadFailed: boolean | undefined;
    registrationTournament: any;
    history: any;
    moreHistory: any;
    refreshedAt: number | undefined;
    actionPending: any;
    renderedKey: string | undefined;
    sticky: PIXI.Container<PIXI.ContainerChild> | null | undefined;
    contentHeight: number | undefined;
    historyPage: any;
    constructor();
    openTab(a: any): void;
    showTab(a: any): void;
    openTournament(a: any): void;
    enablePanning(): void;
    createScrollbar(): PIXI.Container<PIXI.ContainerChild>;
    dragScrollbar(a: any): void;
    updateScrollbar(): void;
    createSocket(): void;
    isForeground(): boolean;
    stopSocket(): void;
    updateConnectionStatus(): void;
    updateStatusLabel(): void;
    connectionTone(): any;
    notify(a: any, b?: any): void;
    syncAccount(): void;
    text(a: any, b: any, c: any, d?: string, e?: any, f?: PIXI.Container<PIXI.ContainerChild>, g?: number, h?: number): any;
    fitText(a: any, b: any, c: any, d: any, e?: string, f?: any, g?: PIXI.Container<PIXI.ContainerChild>, h?: number): any;
    button(a: any, b: any, c: any, d: any, e?: PIXI.Container<PIXI.ContainerChild>, f?: number, g?: any): ProfileActionButton;
    show(a?: any): void;
    hide(): void;
    poll(): void;
    tick(): void;
    addClock /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    presence(): void;
    onState(a: any): void;
    refresh(a?: boolean): Promise<void>;
    failed(a: any): void;
    stateKey(): string;
    update(): void;
    action(a: any): Promise<void>;
    setRegion(a: any): Promise<void>;
    launch(a: any): Promise<void>;
    scroll(): void;
    paintCard(a: any, b: any, c: any, d: any, e: any, f?: any, g?: number): any;
    card(a: any, b: any, c: any, d: any, e?: any, f?: PIXI.Container<PIXI.ContainerChild>, g?: number): any;
    chip(a: any, b: any, c: any, d: any, e?: PIXI.Container<PIXI.ContainerChild>): PIXI.Container<PIXI.ContainerChild>;
    glyph(a: any, b: any, c: any, d: any, e?: PIXI.Container<PIXI.ContainerChild>): PIXI.Graphics;
    progressBar(a: any, b: any, c: any, d: any, e?: any, f?: PIXI.Container<PIXI.ContainerChild>): PIXI.Graphics;
    trophy(a: any, b: any, c: any, d?: PIXI.Container<PIXI.ContainerChild>): PIXI.Graphics;
    medalColor(a: any): any;
    statusColor(a: any): any;
    isLive(a: any): boolean;
    roundName(a: any): string;
    drawSize(a: any): number;
    accountId(): number;
    isOwn(a: any): boolean;
    ownSeries(a: any): any;
    opponentName(a: any): any;
    entrants(a: any): any;
    phase(a: any): any;
    placement(a: any): string;
    shortDate(a: any): any;
    section /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    subheading(a: any, b: any, c?: any): any;
    infoGrid(a: any, b: any, c?: number): any;
    notice(a: any, b: any, c?: any): any;
    openSeries(a: any): void;
    openProfile(a: any): void;
    readable(a: any): any;
    clock /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): number | null;
    nextStep(a: any): {
        title: (string | number | (() => void))[] | null;
        body: string;
        tone: any;
        clock: any;
        action?: undefined;
    } | {
        title: string | (string | number | (() => void))[] | null;
        tone: any;
        clock: any;
        body: string;
        action: any[] | null;
    } | {
        title: string;
        body: string;
        tone: any;
        action?: undefined;
        clock?: undefined;
    } | {
        title: string;
        body: string;
        tone: any;
        action: any;
        clock?: undefined;
    } | {
        title: any;
        tone: any;
        action: any;
        body: string;
        clock: any[];
    };
    currentRound(a: any): any;
    roundTitle /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    renderNextStep /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    confirm(): void;
    renderConfirmation /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    matchRow(a: any, b: any, c?: boolean): any;
    spectatable(a: any): any;
    entrantList /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    renderHeader(a: any): void;
    render(): void;
    emptyState(a: any): any;
    roundStrip /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    renderOverview(a: any): any;
    podium /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    renderRegistration(a: any): any;
    renderParticipation(a: any): any;
    renderMatches(a: any): any;
    renderHistory(): any;
    medalCards /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    historyRow /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    renderRules(): any;
    renderInvitation(): void;
    bracketSlots /** @param {any} a @param {any} [b] */(a: any, b?: any): any[][];
    bracket(a: any): any;
    bracketHeadings /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    shortTime(a: any): string;
    bracketCard /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    details(a: any): any;
    gameCard /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    watchReplay(a: any): void;
    spectate(a: any): void;
}
declare namespace TournamentMenu {
    var UNAVAILABLE: string;
    var ELIGIBILITY_MS: number;
    var Labels: {
        awaiting_players: string;
        invitation_pending: string;
        admin_required: string;
        double_disqualified: string;
        forfeited: string;
        bye: string;
        selected: string;
        void: string;
        incident: string;
        assigned: string;
        played: string;
        no_show: string;
        no_overlap: string;
        refusal: string;
        refused: string;
        disconnect: string;
        leave: string;
        repeated_abandonment: string;
        not_ready: string;
        repeated_not_ready: string;
        double_abandon: string;
        administrator: string;
        administrative_correction: string;
        insufficient_players: string;
        ineligible: string;
        coordinator_outage: string;
        regional_capacity: string;
        server_timeout: string;
        deadline_infrastructure: string;
        infrastructure: string;
        series_resolved: string;
    };
}
declare var partnermenu: {};
declare class PartnerMenu extends Feature {
    partners: {
        title: string;
        url: string;
    }[];
    background: any;
    ox: number;
    oy: number;
    closeButton: ImgButton;
    partnerTitle: PIXI.Text;
    constructor();
    show(): void;
}
declare var serverlistmenu: {};
declare class ServerListMenu extends Feature {
    gameList: any[];
    loadState: string;
    shown: boolean;
    refreshTimeout: number | null;
    activeMode: string;
    activeRegion: string;
    activePrivate: string;
    activeRanked: string;
    activeCustom: string;
    sortKey: string;
    sortDir: number;
    pendingPrivate: {
        game: any;
        spectate: boolean;
    } | null;
    panelWidth: number;
    panelHeight: number;
    background: any;
    titleText: PIXI.Text;
    summaryText: any;
    closeButton: ImgButton;
    refreshButton: PIXI.Container<PIXI.ContainerChild>;
    headerLine: PIXI.Graphics;
    nameSorting: PIXI.Container<PIXI.ContainerChild>;
    regionSorting: PIXI.Container<PIXI.ContainerChild>;
    skillSorting: PIXI.Container<PIXI.ContainerChild>;
    playerSorting: PIXI.Container<PIXI.ContainerChild>;
    list: ClanScrollList;
    passwordPrompt: ServerListPasswordPrompt;
    regionChips: (string | null)[] | undefined;
    modeChips: (string | null)[] | undefined;
    filterPrivate: ServerListChip | undefined;
    filterRanked: ServerListChip | undefined;
    filterCustom: ServerListChip | undefined;
    showLabel: any;
    visibleGames: any[] | undefined;
    constructor();
    createRegionChips(): void;
    createModeChips(): void;
    createKindToggles(): void;
    createSortHeader /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): PIXI.Container<PIXI.ContainerChild>;
    updateSortHeaders(): void;
    updateFilterChips(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    show(): void;
    hide(): void;
    refresh(): Promise<void>;
    setRefreshEnabled(a: any): void;
    setSort(a: any): void;
    sort(): void;
    filter(a?: string, b?: string, c?: string, d?: string, e?: string): void;
    updateSummary(): void;
    createRow /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    updateThumbnails(): void;
    requestJoin(a: any, b?: boolean): void;
    joinGame(a: any, b: any, c?: boolean): void;
    setPasswordInvalid(): void;
}
declare namespace ServerListMenu {
    var JOIN_LOBBY: string;
    var MAP_STARTING_LABEL: string;
    var MODE_ALL: string;
    var REGION_ALL: string;
    var PRIVATE_ALL: string;
    var RANKED_ALL: string;
    var CUSTOM_ALL: string;
    var MODE_DEATHMATCH: string;
    var MODE_PAINTBALL: string;
    var MODE_TEAM_DEATHMATCH: string;
    var MODE_CAPTURE_THE_FLAG: string;
    var MODE_DODGEBALL: string;
    var MODE_TRAINING: string;
    var MODE_ZOMBIE_SURVIVAL: string;
    var MODE_1V1: string;
    var REGION_NA_EAST: string;
    var REGION_EU_WEST: string;
    var REGION_AS_SOUTH: string;
    var REGION_MAP: {
        [ServerListMenu.REGION_NA_EAST]: string;
        [ServerListMenu.REGION_EU_WEST]: string;
        [ServerListMenu.REGION_AS_SOUTH]: string;
    };
    var COL_REGION: string;
    var COL_NAME: string;
    var COL_SKILL: string;
    var COL_PLAYERS: string;
    var LOAD_IDLE: string;
    var LOADING: string;
    var LOAD_FAILED: string;
    var MODE_FILTERS: (string | null)[][];
    var REGION_FILTERS: (string | null)[][];
    var MODE_ICONS: {
        dm: string;
        tdm: string;
        pb: string;
        ctf: string;
        db: string;
        tr: string;
        zs: string;
        "1v1": string;
        Tournament: string;
    };
    var REGION_TITLES: {
        na: string;
        eu: string;
        as: string;
    };
    var LAYOUT: {
        headerTop: number;
        headerButton: number;
        headerGap: number;
        refreshX: number;
        filterY: number;
        filterHeight: number;
        headerY: number;
        listX: number;
        listY: number;
        listWidth: number;
        listHeight: number;
    };
    var COLUMNS: {
        thumb: number;
        name: number;
        region: number;
        skill: number;
        players: number;
    };
    var ROW_HEIGHT: number;
    var ROW_GAP: number;
    var THUMB_SIZE: number;
    var THUMB_TEXTURE_SIZE: number;
    var CHIP_GAP: number;
    var REFRESH_COOLDOWN_MS: number;
    var DEFAULT_CAPACITY: number;
    var DUEL_CAPACITY: number;
    var normalizeGameList: (a: any) => any;
    var matchesFilters: (a: any, b?: any, c?: any, d?: any, e?: any, f?: any) => boolean;
    var sortGames: (a: any, b?: any, c?: any) => any;
    var modeCounts: (a: any) => {};
    var capacity: (a: any) => number;
    var modeIcon: (a: any) => any;
    var thumbnails: Map<any, any>;
    var loadThumbnail: (a: any) => any;
}
declare class ServerListChip extends PIXI.Container {
    chipHeight: any;
    toggle: boolean;
    dimmed: boolean;
    hovered: boolean;
    active: boolean;
    eventMode: string;
    cursor: string;
    background: PIXI.Graphics;
    box: PIXI.Graphics | undefined;
    check: any;
    icon: any;
    label: any;
    chipWidth: number;
    hitArea: PIXI.Rectangle;
    constructor(a: any, b: any, c: any, d?: boolean);
    setActive(a: any): void;
    setDimmed(a: any): void;
    paint(): void;
}
declare namespace ServerListChip {
    var CLICK: string;
    var PADDING: number;
}
declare class ServerListRow extends PIXI.Container {
    game: any;
    id: any;
    index: any;
    rowWidth: any;
    rowHeight: number;
    thumbRequested: boolean;
    hovered: boolean;
    eventMode: string;
    cursor: string;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    thumbFrame: PIXI.Graphics;
    thumbPlaceholder: any;
    thumb: PIXI.Sprite;
    thumbBorder: PIXI.Graphics;
    nameText: any;
    modeIcon: any;
    mapText: any;
    regionText: any;
    skillIcon: PIXI.Sprite | undefined;
    skillText: any;
    full: boolean;
    playerText: any;
    capacityText: any;
    capacityBar: PIXI.Graphics | undefined;
    spectateButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    spectatorText: any;
    joinButton: LobbyActionButton | undefined;
    constructor(a: any, b?: any, c?: any);
    paint(): void;
    requestThumbnail(): void;
    setThumbnail(a: any): void;
}
declare namespace ServerListRow {
    var JOIN: string;
    var SPECTATE: string;
    var DETAILS: string;
    var BAR_WIDTH: number;
    var JOIN_WIDTH: number;
    var JOIN_HEIGHT: number;
    var SPECTATE_SIZE: number;
}
declare class ServerListPasswordPrompt extends PIXI.Container {
    game: any;
    spectate: boolean;
    shade: PIXI.Graphics;
    card: PIXI.Container<PIXI.ContainerChild>;
    nameText: any;
    passwordField: InputField;
    errorText: any;
    joinButton: LobbyActionButton;
    cancelButton: LobbyActionButton;
    lastGame: string | undefined;
    constructor(a: any, b?: any);
    open(a: any, b?: boolean, c?: boolean): void;
    close(): void;
    submit(): void;
}
declare namespace ServerListPasswordPrompt {
    var SUBMIT: string;
    var WIDTH: number;
    var HEIGHT: number;
}
declare var servercustomizationmenu: {};
declare class ServerCustomizationMenu extends Feature {
    ox: number;
    oy: number;
    panelWidth: number;
    panelHeight: number;
    maps: any[];
    drops: any[];
    settings: {
        maps: never[];
        weapons: never[];
        drops: never[];
        shuriken: boolean;
    };
    selectedMode: any;
    background: any;
    serverCustomizationTitle: PIXI.Text;
    summaryText: any;
    columns: {
        weapon: {
            heading: null;
            count: any;
            toggle: LobbyTextButton;
            empty: null;
            name: any;
        };
        map: {
            heading: null;
            count: any;
            toggle: LobbyTextButton;
            empty: null;
            name: any;
        };
        drop: {
            heading: null;
            count: any;
            toggle: LobbyTextButton;
            empty: null;
            name: any;
        };
    };
    acceptButton: LobbyActionButton;
    setShuriken: Checkbox;
    mapImage: PIXI.Sprite;
    paintballRules: PIXI.Text;
    mapPreviewTitle: any;
    hoveredMapRow: MapSelectionListTableRow | null | undefined;
    mapPreviewPointer: PIXI.Point | undefined;
    equipmentArtReady: boolean | undefined;
    constructor();
    createColumn /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): {
        heading: null;
        count: any;
        toggle: LobbyTextButton;
        empty: null;
        name: any;
    };
    columnRows(a: any): any;
    toggleColumn(a: any): void;
    updateColumn(a: any): void;
    hide(): void;
    hideMapPreview(): void;
    positionMapPreview(a?: any): void;
    show(): void;
    onSetShuriken(a: any): void;
    onWeaponSelectionChange /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onMapSelectionChange /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onDropSelectionChange /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onAccept(): void;
    onCancel(): void;
    loadContent(): Promise<void>;
    setMode(a: any): void;
    loadMapImage(a: any): Promise<void>;
    onImageLoaded(a: any): void;
    filterMaps(): void;
}
declare namespace ServerCustomizationMenu {
    var TitleTextStyle: () => PIXI.TextStyle;
    var LIST: {
        WIDTH: number;
        TOP: number;
        HEIGHT: number;
    };
    var ROW_WIDTH: number;
    var ROW_HEIGHT: number;
    var ROW_MIDDLE: number;
    var drawSelectionRowBackground: (a: any, b: any, c: any, d?: boolean) => void;
    var updateSelectionRowVisual: (a: any) => void;
    var ACCEPT: string;
    var CANCEL: string;
    var INIT: string;
    var SHOW: string;
}
declare class SelectionListTableRow extends PIXI.Container {
    id: any;
    index: any;
    changeEvent: any;
    selected: boolean;
    interactive: boolean;
    hovered: boolean;
    icon: any;
    background: PIXI.Graphics;
    nameText: any;
    constructor(a: any, b?: any, c?: any, d?: any);
    onHover(): void;
    onHoverEnd(): void;
    setIcon(a: any, b: any, c: any, d?: number): void;
    change(a?: boolean): void;
}
declare class WeaponSelectionListTableRow extends SelectionListTableRow {
    constructor(a: any, b?: any, c?: any);
    loadIcon(): void;
}
declare namespace WeaponSelectionListTableRow {
    var CHANGE: string;
}
declare class MapSelectionListTableRow extends SelectionListTableRow {
    constructor(a: any, b?: any, c?: any, d?: any);
    onHover(a: any): void;
    onHoverEnd(): void;
}
declare namespace MapSelectionListTableRow {
    var CHANGE: string;
    var HOVER: string;
    var HOVER_END: string;
}
declare class DropSelectionListTableRow extends SelectionListTableRow {
    prefabId: any;
    constructor(a: any, b?: any, c?: any, d?: any);
    loadIcon(): void;
}
declare namespace DropSelectionListTableRow {
    var CHANGE: string;
}
declare class SelectionListScrollbar extends PIXI.Container {
    scrolling: boolean;
    start: number;
    h: any;
    oy: number;
    scrollBar: PIXI.Graphics;
    scrollButton: PIXI.Graphics;
    scrollPointerId: number | null;
    wheelListener: (c: any) => void;
    constructor(a: any, b?: number);
    enableWheel(): void;
    disableWheel(): void;
    scroll(a: any): void;
    reset(): void;
    onMouseOver(): void;
    onMouseOut(): void;
}
declare namespace SelectionListScrollbar {
    var SCROLL: string;
}
declare var lobbypanels: {};
declare class LobbyTextButton extends PIXI.Container {
    eventMode: string;
    cursor: string;
    buttonWidth: number;
    buttonHeight: number;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    label: any;
    icon: any;
    active: boolean;
    constructor(a: any, b?: number, c?: number, d?: any);
    setActive(a: any): void;
    draw(a: any): void;
}
declare namespace LobbyTextButton {
    var CLICK: string;
}
declare class LobbyPlayerList extends PIXI.Container {
    listWidth: any;
    listHeight: any;
    rowCount: number;
    scrollOffset: number;
    eventMode: string;
    hitArea: PIXI.Rectangle;
    frame: PIXI.Graphics;
    rows: PIXI.Container<PIXI.ContainerChild>;
    rowMask: PIXI.Graphics;
    scrollIndicator: PIXI.Graphics;
    wheelListener: (c: any) => void;
    dragPointerId: number | null;
    dragStartY: number;
    dragMoved: boolean;
    constructor(a: any, b?: any);
    onDragMove(a: any): void;
    static teamName(a: any): "Alpha" | "Bravo";
    static smallerTeam(a: any): 0 | 1;
    static slots(a: any): boolean;
    setState /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    visibleRows(): number;
    maxScroll(): number;
    scrollBy(a: any): void;
    drawScrollIndicator(): void;
}
declare namespace LobbyPlayerList {
    var ROW_HEIGHT: number;
    var CONTROL_ICONS: {
        P: string;
        S: string;
    };
    var ASSIGN: string;
    var KICK: string;
    var DRAG_THRESHOLD: number;
}
declare class LobbyOverlayPanel extends PIXI.Container {
    panelWidth: any;
    panelHeight: any;
    eventMode: string;
    background: any;
    title: PIXI.Text;
    closeButton: ImgButton;
    constructor(a: any, b?: any, c?: any);
    close(): void;
}
declare namespace LobbyOverlayPanel {
    var CLOSE: string;
}
declare class LobbyConfigPanel extends LobbyOverlayPanel {
    values: {};
    details: any;
    state: any;
    loading: Promise<void> | null;
    drops: Map<string, any> | null;
    maps: Map<string, any> | null;
    constructor();
    loadNames(): void;
    static durationText(a: any): string;
    static serverTitle(a: any): any;
    setState(a: any): void;
}
declare namespace LobbyConfigPanel {
    var FIELDS: string[];
}
declare class LobbyInvitePanel extends LobbyOverlayPanel {
    list: PIXI.Container<PIXI.ContainerChild>;
    info: any;
    request: number;
    constructor();
    static parseSeen(a: any): Date;
    load(a: any): Promise<void>;
}
declare namespace LobbyInvitePanel {
    var MAX_ROWS: number;
    var INVITE: string;
}
declare var servercreationmenu: {};
declare class ServerCreationMenu extends Feature {
    panelWidth: number;
    panelHeight: number;
    leftX: number;
    leftWidth: number;
    rightX: number;
    rightWidth: number;
    price: number;
    duration: string;
    mode: string;
    playerLimit: number;
    customization: {
        maps: never[];
        weapons: never[];
        drops: never[];
        shuriken: boolean;
    };
    isPrivate: boolean;
    isRanked: boolean;
    isCustom: boolean;
    onClientConnectBinding: () => void;
    connectionRequest: number;
    createdServerName: string;
    createdServerId: number;
    lobbyClient: any;
    lobbyRole: string;
    lobbyStartPending: boolean;
    lobbyStatusIsDefault: boolean;
    background: any;
    closeButton: ImgButton;
    customizationMenu: ServerCustomizationMenu;
    serverCreationTitle: any;
    summaryText: any;
    serverCreationNameLabel: any;
    nameHint: any;
    nameField: InputField | undefined;
    serverCreationModeLabel: any;
    modeTitle: any;
    modeList: CreationModePicker | undefined;
    setPrivate: any;
    setRanked: any;
    setCustom: any;
    passwordField: InputField | undefined;
    customizationButton: any;
    serverCreationPriceLabel: any;
    goldIcon: PIXI.Sprite | undefined;
    serverCreationPriceValue: any;
    createButton: any;
    serverCreationDurationLabel: any;
    serverCreationLimitLabel: any;
    limitList: any;
    durationList: any;
    serverList: any;
    confirmationPanelWidth: number | undefined;
    confirmationPanelHeight: number | undefined;
    confirmationContainer: PIXI.Container<PIXI.ContainerChild> | undefined;
    confirmationName: any;
    confirmationDetails: any;
    confirmationInfoTitle: any;
    errorMessage: any;
    confirmationPrice: any;
    confirmationDecline: any;
    confirmationAccept: any;
    successPanelWidth: number | undefined;
    successPanelHeight: number | undefined;
    successContainer: PIXI.Container<PIXI.ContainerChild> | undefined;
    successInfoTitle: any;
    toLobbyAccept: any;
    successAccept: any;
    lobbyPanel: PIXI.Graphics | undefined;
    lobbyTitle: any;
    lobbyLeaveButton: LobbyTextButton | undefined;
    lobbyInviteButton: LobbyTextButton | undefined;
    lobbySettingsButton: LobbyTextButton | undefined;
    lobbyTitleWidth: number | undefined;
    playerList: LobbyPlayerList | undefined;
    lobbyPlaceholder: PIXI.Container<PIXI.ContainerChild> | undefined;
    openLobbyButton: any;
    lobbyStatus: any;
    configPanel: LobbyConfigPanel | undefined;
    invitePanel: LobbyInvitePanel | undefined;
    chatPanel: GameLobbyChatPanel | undefined;
    constructor();
    addHeading /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): null;
    addText(a: any, b: any, c: any, d: any, e: any, f?: PIXI.Container<PIXI.ContainerChild>, g?: any): any;
    addCaption /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    addOption /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    addSelector /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): any;
    addButton(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k?: PIXI.Container<PIXI.ContainerChild>, l?: {}): any;
    buildSettings(): void;
    buildDialogs(): void;
    buildLobbyColumn(): void;
    bindLobby(): any;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    show(): void;
    hide(): void;
    onClose(): void;
    onModeListSelect(a: any): void;
    updateModeTitle(): void;
    onDurationListSelect(a: any): void;
    onLimitListSelect(a: any): void;
    onSetPrivate(a: any): void;
    onSetRanked(a: any): void;
    onSetCustom(a: any): void;
    updateCustomizationButton(): void;
    onSettingsChanged(): void;
    buildConfig(): {
        mode: string;
        server: number;
        duration: {
            type: string;
            rounds: number;
            minutes?: undefined;
        } | {
            rounds?: undefined;
            type: string;
            minutes: number;
        };
        playerLimit: number;
        stats: boolean;
        custom: boolean;
        customization: {
            maps: string[];
            weapons: string[];
            drops: string[];
            shuriken: boolean;
        };
    } | null;
    updatePrice(): void;
    updatePasswordField(): void;
    onCustomizeServerInit(): void;
    onOpenLobby(): void;
    leaveLobby(): void;
    onLobbyState(a: any): void;
    onLobbyLeft(a: any): void;
    onLobbyNotice(a: any): void;
    setLobbyStatus(a: any, b?: boolean, c?: boolean, d?: boolean): void;
    setLobbyRole(a: any): void;
    applyLobbyConfig(a: any): void;
    applyLobbyServer(a: any): void;
    updateLobbyControls(): void;
    showConfigPanel(): void;
    showInvitePanel(): void;
    onCreateServerCancel(): void;
    setErrorMessage(a?: string): void;
    updateConfirmation(): void;
    onClientConnect(): void;
    onClientDisconnect(): void;
    onCreateServerInit(): Promise<void>;
    hideConfirmationContainer(): void;
    setCreationEnabled(a: any): void;
    disableCreationInput(): void;
    enableCreationInput(): void;
    onCreateServerConfirm(): Promise<void>;
    setCreatedStatus(a: any): void;
    onSuccessJoinGameAccept(): void;
    onSuccessToLobbyAccept(): void;
}
declare namespace ServerCreationMenu {
    var TitleTextStyle: () => PIXI.TextStyle;
    var LOBBY_NONE: string;
    var LOBBY_HOST: string;
    var LOBBY_MEMBER: string;
    var FIELD_HEIGHT: number;
    var MIN_NAME: number;
    var MAX_NAME: number;
    var BASE_PRICE: number;
    var createCoin: () => PIXI.Sprite;
    var MIN_PLAYERS: number;
    var MAX_PLAYERS: number;
    var DURATION_A: string;
    var DURATION_B: string;
    var DURATION_C: string;
    var DURATION_D: string;
    var DURATION_E: string;
    var DURATION_F: string;
    var DURATION_G: string;
    var DURATION_ROUNDS: number[];
    var DURATION_ITEMS: string[][];
    var DURATION_PRICE_MAP: {
        [ServerCreationMenu.DURATION_A]: number;
        [ServerCreationMenu.DURATION_B]: number;
        [ServerCreationMenu.DURATION_C]: number;
        [ServerCreationMenu.DURATION_D]: number;
        [ServerCreationMenu.DURATION_E]: number;
        [ServerCreationMenu.DURATION_F]: number;
        [ServerCreationMenu.DURATION_G]: number;
        "3r": number;
        "5r": number;
        "10r": number;
        "15r": number;
        "20r": number;
    };
    var durationConfig: (a: any) => {
        type: string;
        rounds: number;
        minutes?: undefined;
    } | {
        rounds?: undefined;
        type: string;
        minutes: number;
    };
    var durationValue: (a: any) => string;
}
declare class CreationModePicker extends PIXI.Container {
    tiles: any[];
    value: any;
    constructor(a: any, b: any, c: any, d?: number);
    setValue(a: any): void;
    getValue(): any;
    paint(a: any): void;
}
declare namespace CreationModePicker {
    var CHANGE: string;
}
declare var clanmenu: {};
declare class ClanMenu extends Feature {
    clanRequest: number;
    clanPhotoMembers: any[];
    panelWidth: number;
    panelHeight: number;
    background: any;
    titleText: PIXI.Text;
    headerLine: PIXI.Graphics;
    closeButton: ImgButton;
    crest: ClanCrest;
    nameText: any;
    metaText: any;
    skillRankText: any;
    levelRankText: any;
    nameRight: number;
    levelCard: {
        iconX: any;
        iconY: any;
        icon: null;
        value: any;
        detail: null;
        note: any;
    };
    skillCard: {
        iconX: any;
        iconY: any;
        icon: null;
        value: any;
        detail: null;
        note: any;
    };
    tiles: {};
    membersTitle: any;
    memberCountText: any;
    clanPhotoButton: LobbyActionButton;
    memberList: ClanMemberList;
    clanPhotoPanel: ClanPhotoPanel;
    clanName: string | undefined;
    metaParts: any[] | string[] | undefined;
    constructor();
    createHeroRank /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    createAverageCard /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): {
        iconX: any;
        iconY: any;
        icon: null;
        value: any;
        detail: null;
        note: any;
    };
    setAverage /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    createTile /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    resizeClanPhotoPanel /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    raisePhotoPanelLayer(): void;
    restorePhotoPanelLayer(): void;
    show(a: any): void;
    hide(): void;
    setLoading(): void;
    loadClan(a: any): Promise<void>;
    displayClan /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    displayMembers /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateMeta(): void;
    onClanPhotoButtonReleased(): void;
    static formatRatio /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
}
declare namespace ClanMenu {
    var LAYOUT: {
        hero: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
        stats: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
        members: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
    };
    var CREST_SIZE: number;
    var RANK_WIDTH: number;
    var AVERAGE_HEIGHT: number;
    var PHOTO_BUTTON_WIDTH: number;
    var TILES: string[][];
}
declare var loadingmenu: {};
declare class LoadingMenu extends Feature {
    panelWidth: number;
    panelHeight: number;
    modalWidth: number;
    modalHeight: number;
    modalX: number;
    modalY: number;
    visualizerSize: number;
    visualizerScale: number;
    previewSize: number;
    previewGap: number;
    background: any;
    modalPanel: any;
    headerLine: PIXI.Graphics;
    previewPanel: any;
    cancelCount: number;
    title: PIXI.Text;
    statusText: PIXI.Text;
    visualizer: Visualizer;
    cancelButton: ProfileActionButton;
    constructor();
    update(a?: number): void;
    show(): void;
    setTitle(a: any): void;
    setStatus(a: any): void;
    setConnectionFailed(): void;
    layout(): void;
}
declare namespace LoadingMenu {
    var CANCEL_COUNT: number;
}
declare var renamemenu: {};
declare class RenameMenu extends Feature {
    panelWidth: number;
    panelHeight: number;
    background: any;
    ox: number;
    closeButton: ImgButton;
    renameDescription: PIXI.Text;
    usernameTitle: PIXI.Text;
    passwordTitle: PIXI.Text;
    errorMessage: PIXI.Text;
    nameField: InputField;
    passwordField: InputField;
    submitButton: LoginActionButton;
    loadingContainer: PIXI.Container<PIXI.ContainerChild>;
    loadingBackground: PIXI.Graphics;
    loadingText: PIXI.Text;
    completedContainer: PIXI.Container<PIXI.ContainerChild>;
    completedBackground: PIXI.Graphics;
    completedText: PIXI.Text;
    completedButton: LoginActionButton;
    constructor();
    show(): void;
    reset(): void;
    validateForm(): {
        valid: boolean;
        error: string;
    };
    onSubmitButtonReleased(): Promise<void>;
    displayLoadingMessage(): void;
    displayCompletedMessage(): void;
    onCompletedButtonReleased(): void;
    onCancelButtonReleased(): void;
    displayErrorMessage(a: any): void;
}
declare var logoutmenu: {};
declare class LogoutMenu extends Feature {
    panelWidth: number;
    panelHeight: number;
    panelTop: number;
    background: any;
    closeButton: ImgButton;
    dialog: PIXI.Container<PIXI.ContainerChild> | undefined;
    card: PIXI.Graphics | undefined;
    badge: any;
    badgeIcon: any;
    title: any;
    subtitle: any;
    accountBox: any;
    avatarFrame: any;
    avatarHolder: PIXI.Container<PIXI.ContainerChild> | undefined;
    avatarFallback: any;
    avatarBorder: any;
    accountLabel: any;
    accountName: any;
    accountLevel: any;
    noticePanel: any;
    noticeIcons: {
        key: any;
        warning: any;
    } | undefined;
    noticeTitle: any;
    noticeText: any;
    cancelButton: LobbyActionButton | undefined;
    renameButton: LobbyActionButton | undefined;
    logoutButton: LobbyActionButton | undefined;
    avatar: {
        thumbnail: Thumbnail;
        view: PIXI.Sprite;
    } | null | undefined;
    constructor();
    createDialog(): void;
    show(a?: boolean): void;
    layoutDialog(a: any): void;
    setAvatar(a: any): void;
    releaseAvatar(): void;
    reset(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onRenameButtonReleased(): void;
    onLogoutButtonReleased(): void;
    static text(a: any, b: any, c: any, d?: any): any;
}
declare namespace LogoutMenu {
    var CARD_WIDTH: number;
    var INSET: number;
}
declare var fastdebuglinerenderer: {};
declare class FastDebugLineRenderer extends PIXI.Mesh {
    positionBuffer: PIXI.Buffer;
    colorBuffer: number;
    positionData: Float32Array<ArrayBuffer>;
    colorData: Uint8Array<ArrayBuffer>;
    vertexCapacity: number;
    drawState: {
        vertexCount: number;
    };
    eventMode: string;
    cullable: boolean;
    interactive: boolean;
    constructor(a?: number);
    begin(): void;
    line(a: any, b: any, c: any, d: any, e: any, f?: number): void;
    end(): void;
    ensureVertexCapacity(a: any): void;
    destroy(a: any): void;
    static getShader(): any;
}
declare namespace FastDebugLineRenderer {
    var Shader: PIXI.Shader;
    var GlVertexSource: string;
    var GlFragmentSource: string;
    var GpuSource: string;
}
declare var box2ddebugdraw: {};
declare class Box2DDebugDraw extends FastDebugLineRenderer {
    pixelsPerMeter: any;
    nodeStack: any[];
    seenBodies: Set<any>;
    lowerY: number;
    lowerX: number;
    upperY: number;
    upperX: number;
    drawMatchFixture: (b: any) => boolean;
    constructor(a: any);
    update /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setViewport(a: any): void;
    aabbIntersectsViewport(a: any): boolean;
    drawTreeAABB /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    drawAABB /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    drawFixture(a: any): void;
    getFixtureColor(a: any): number;
    drawCircle /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    drawPolygon /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    drawEdge /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    drawBodyVelocity(a: any): void;
    static createLegend(a: any): any;
}
declare namespace Box2DDebugDraw {
    var StaticBody: number;
    var KinematicBody: number;
    var CircleShape: number;
    var PolygonShape: number;
    var EdgeShape: number;
    var CircleSegments: number;
    var VelocitySeconds: number;
    var MaxVelocityLength: number;
    var ArrowLength: number;
    var ViewPadding: number;
    var Colors: {
        Static: number;
        Dynamic: number;
        Kinematic: number;
        Sleeping: number;
        Inactive: number;
        Sensor: number;
        Velocity: number;
    };
    var LegendText: string;
}
declare var touchicons: {};
declare class TouchIcons {
    static draw(a: any, b: any, c?: number): any;
}
declare namespace TouchIcons {
    var Shapes: {
        jump: (string | number)[][];
        crouch: (string | number)[][];
        prone: (string | number)[][];
        reload: (string | number)[][];
        swap: (string | number)[][];
        throw: (string | number)[][];
        drop: (string | number)[][];
        dropMark: (string | number)[][];
        flag: (string | number)[][];
        fire: (string | number)[][];
        silk: (string | number)[][];
        weapons: (string | number)[][];
        scores: (string | number)[][];
        chat: (string | number)[][];
        teamchat: (string | number)[][];
        chevron: (string | number)[][];
    };
}
declare var touchlayout: {};
declare class TouchLayout {
    static get(a?: boolean): {
        safe: {
            top: number;
            right: number;
            bottom: number;
            left: number;
        };
        portrait: boolean;
        left: number;
        right: number;
        statusY: number;
        toolbarY: number;
        scoreY: number;
        feedY: number;
        chatY: number;
    };
    static area(): {
        left: number;
        top: number;
        width: number;
        height: number;
        portrait: boolean;
        rows: number;
    };
    static clear /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        left: number;
        right: number;
    };
    static options(a: any): {
        claw: boolean;
        aimFire: boolean;
        flyRing: boolean;
    };
    static customKey /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static plan(a: any, b?: {
        left: number;
        top: number;
        width: number;
        height: number;
        portrait: boolean;
        rows: number;
    }): {
        unit: number;
        controls: any;
    };
    static confine(a: any, b: any, { width: c, height: d, rows: e }: {
        height: any;
        rows: any;
        width: any;
    }): void;
    static customize(a: any, b: any, c: any, { x: d, y: e, scale: f, size: g, hidden: h }: {
        hidden: any;
        scale: any;
        size: any;
        x: any;
        y: any;
    }): any;
}
declare namespace TouchLayout {
    var DUAL: string;
    var CLAW: string;
    var MARGIN: number;
    var MENU_WIDTH: number;
    var REACH: number;
    var MIN_SIZE: number;
    var MAX_SIZE: number;
}
declare var touchcontrols: {};
declare class TouchStick extends PIXI.Container {
    aim: any;
    onChange: any;
    targetAngle: number | null;
    aimAngle: number | null;
    pointerId: any;
    firing: boolean;
    radius: number;
    localPoint: PIXI.Point;
    home: PIXI.Point;
    anchorPoint: PIXI.Point;
    driftX: number;
    driftY: number;
    limitDrift: any;
    tapRadius: number;
    tapCandidate: boolean;
    pressedAt: number;
    lastTapAt: number;
    onFireZone: any;
    onDoubleTap: any;
    eventMode: string;
    interactiveChildren: boolean;
    hitArea: PIXI.Circle;
    ring: PIXI.Graphics;
    fireLine: PIXI.Graphics | undefined;
    marks: any;
    flying: boolean | undefined;
    flyRing: boolean | undefined;
    flyLine: PIXI.Graphics | undefined;
    gauge: TouchGauge | undefined;
    knob: PIXI.Container<PIXI.ContainerChild>;
    pullX: number | undefined;
    pullY: number | undefined;
    constructor(a: any, b?: any);
    setFlyRing(a: any): void;
    setHome /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    begin(a: any, b?: any): boolean;
    updateDrift /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    move(a: any): void;
    applyPull(): void;
    steer /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    mark(a: any, b: any, c?: boolean): void;
    update(a: any): void;
    release(a?: any, b?: boolean): void;
}
declare namespace TouchStick {
    var MAX_DRIFT: number;
    var DRIFT_FOLLOW: number;
    var TAP_MS: number;
    var DOUBLE_TAP_MS: number;
    var FIRE_AT: number;
    var FLY_AT: number;
    var IDLE_ALPHA: number;
    var MARK_ALPHA: number;
}
declare class TouchGauge extends PIXI.Graphics {
    radius: any;
    thickness: any;
    step: number;
    color: number;
    eventMode: string;
    constructor(a: any, b?: any);
    set /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace TouchGauge {
    var STEPS: number;
}
declare class TouchSpectator extends PIXI.Container {
    onGesture: any;
    pointers: Map<any, any>;
    eventMode: string;
    hitArea: PIXI.Rectangle;
    started: number;
    pinched: boolean;
    tap: boolean;
    distance: number;
    constructor(a: any);
    pinchDistance(): number;
    move(a: any): void;
    release(a: any, b?: boolean): void;
    reset(): void;
}
declare class TouchControls extends PIXI.Container {
    onAction: any;
    onAim: any;
    onInterface: any;
    onCommit: () => void;
    actionSources: any;
    buttons: any;
    enabled: boolean;
    eventMode: string;
    lookPointers: Set<any>;
    lookArea: PIXI.Container<PIXI.ContainerChild>;
    aimPointer: PIXI.Graphics;
    spectator: TouchSpectator;
    gameplay: PIXI.Container<PIXI.ContainerChild>;
    roped: boolean;
    movementUp: boolean;
    movementProne: boolean;
    movementDown: boolean;
    airborne: boolean;
    movement: TouchStick;
    targeting: TouchStick;
    claw: boolean;
    editing: boolean;
    hiddenIds: Set<any>;
    zones: PIXI.Container<PIXI.ContainerChild>[];
    state: {
        flag: boolean;
        drop: boolean;
        beltCount: number;
        teams: boolean;
    };
    artCache: Map<any, any>;
    stickButtons: Map<TouchStick, never[]>;
    hiddenStickButtons: Set<any>;
    toolbar: PIXI.Container<PIXI.ContainerChild>;
    utilityButtons: any[];
    nativeRelease: (g: any) => void;
    resetListener: () => void;
    observer: boolean | undefined;
    spider: any;
    layoutSettings: any;
    layoutObserver: boolean | undefined;
    layoutWidth: number | undefined;
    layoutHeight: number | undefined;
    haptics: boolean | undefined;
    replay: any;
    constructor(a: any, b: any, c: any, d?: () => void, e?: () => void, f?: () => void);
    beginLook(a: any): void;
    isNearButton(a: any): boolean;
    getFloatOrigin /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    pulse(): void;
    setRoped(a: any): void;
    update(a?: number, b?: boolean): void;
    updateAimPointer /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static capture(a: any): void;
    createAction /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    setIcon /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setArt /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static fitArt /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Container<PIXI.ContainerChild>;
    setState(a: any): void;
    setWeaponArt /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    setAction /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    isAiming(): boolean;
    getDriftLimit /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
    toggleStickButtons(a: any): void;
    applyStickButtonVisibility(): void;
    isOffered(a: any): boolean;
    releasePointer(a: any): void;
    reset(): void;
    sync(a: any, b: any, c: any, d?: boolean, e?: boolean): void;
    layout(a?: {}): void;
    getControl(a: any): any;
    static isStick(a: any): boolean;
    static hitRadius(a: any): any;
    setReplay(a: any): void;
    layoutToolbar(a?: {
        safe: {
            top: number;
            right: number;
            bottom: number;
            left: number;
        };
        portrait: boolean;
        left: number;
        right: number;
        statusY: number;
        toolbarY: number;
        scoreY: number;
        feedY: number;
        chatY: number;
    }): void;
}
declare namespace TouchControls {
    var IDLE_BUTTON_ALPHA: number;
    var IDLE_FACE_ALPHA: number;
    var UNAVAILABLE_ALPHA: number;
    var ACCENT: number;
    var DANGER: number;
    var JET: number;
    var PULSE_MS: number;
    var ARC: number;
    var SIZES: {
        large: {
            radius: number;
            hit: number;
        };
        medium: {
            radius: number;
            hit: number;
        };
        small: {
            radius: number;
            hit: number;
        };
    };
    var STICK_HIT: number;
    var MISS_MARGIN: number;
    var BUTTONS: {
        jump: {
            controls: string[];
            size: string;
            byMovement: boolean;
        };
        crouch: {
            controls: string[];
            size: string;
            byMovement: boolean;
        };
        prone: {
            controls: string[];
            size: string;
            byMovement: boolean;
        };
        fire: {
            controls: string[];
            size: string;
            byMovement: boolean;
        };
        throw: {
            controls: string[];
            size: string;
            byMovement: boolean;
        };
        reload: {
            controls: string[];
            size: string;
            byMovement: boolean;
        };
        swap: {
            controls: string[];
            size: string;
            byMovement: boolean;
        };
        drop: {
            controls: string[];
            size: string;
            byMovement: boolean;
        };
        flag: {
            controls: string[];
            size: string;
            byMovement: boolean;
        };
    };
}
declare var throwcharge: {};
declare class ThrowCharge {
    static speed(a: any): number;
    static isFull(a: any): boolean;
    static isHeld(a: any): boolean;
}
declare namespace ThrowCharge {
    var FULL_TICKS: number;
    var SHOW_TICKS: number;
    var MAX: number;
}
declare var spidersprite: {};
declare class SpiderSprite {
    root: PIXI.Container<PIXI.ContainerChild>;
    body: PIXI.Container<PIXI.ContainerChild>;
    p: {
        x: number;
        y: number;
    };
    rotation: any;
    phase: number;
    legs: {
        upper: PIXI.Sprite;
        lower: PIXI.Sprite;
        side: number;
        index: number;
        x: number;
        y: number;
        vx: number;
        vy: number;
    }[];
    motionVX: number;
    motionVY: number;
    swingTime: number;
    swingX: number;
    swingY: number;
    swingVX: number;
    swingVY: number;
    wasPlanted: boolean;
    string: PIXI.Sprite;
    shell: PIXI.Container<PIXI.ContainerChild>;
    row: any;
    deadFor: number | undefined;
    alive: boolean | undefined;
    carrierOffsetX: number | undefined;
    carrierOffsetY: number | undefined;
    carrierId: any;
    constructor(a: any);
    setRow(a: any): void;
    markMissing(): void;
    update(a: any, b?: any, c?: any): boolean;
    updateBodySpring /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    updateLegs /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    destroy(): void;
    static segment(a: any): PIXI.Sprite;
    static placeSegment /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    static icon(a: any): PIXI.Graphics;
}
declare var spiderwebsprites: {};
declare class SpiderWebSprites {
    canvas: any;
    manager: any;
    shots: Map<any, any>;
    patches: Map<any, any>;
    wraps: Map<any, any>;
    static wrapArt: PIXI.GraphicsContext | undefined;
    static patchArt: PIXI.Texture<PIXI.TextureSource<any>> | undefined;
    constructor(a: any, b?: any);
    setSnapshot(a: any): void;
    reconcile /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    makeShot(a: any): {
        sprite: PIXI.Graphics;
    };
    makePatch(a: any): {
        sprite: SludgePuddleSprite;
        terrainChecked: boolean;
        spread: number;
        height: number;
    };
    makeWrap(): {
        sprite: PIXI.Container<PIXI.ContainerChild>;
        bands: {
            limb: any;
            graphic: PIXI.Graphics;
            width: number;
            height: any;
        }[];
        age: number;
    };
    update(a: any): void;
    clear(): void;
    static wrapContext(): PIXI.GraphicsContext;
    static patchTexture(): PIXI.Texture<PIXI.TextureSource<any>>;
}
declare var grappleropeview: {};
declare class GrappleRopeView {
    canvas: any;
    manager: any;
    root: PIXI.Container<PIXI.ContainerChild>;
    lines: Map<any, any>;
    end: {
        x: number;
        y: number;
    };
    placed: {
        x: number;
        y: number;
    };
    constructor(a: any, b?: any);
    onEvent /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static play /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getLine(a: any): any;
    update(): void;
    getEnd(a: any): {
        x: number;
        y: number;
    };
    static ease(a: any): number;
    place /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        x: number;
        y: number;
    };
    updateBends /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    drawRope(a: any): boolean;
    drawRetraction(a: any): boolean;
    draw /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static createSegment /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        edge: PIXI.Sprite;
        core: PIXI.Sprite;
    };
    playWinch(a: any): void;
}
declare namespace GrappleRopeView {
    var HOOK_PIVOT: {
        x: number;
        y: number;
    };
    var HOOK_SCALE: number;
    var SAG_SEGMENTS: number;
    var MIN_SLACK: number;
    var RETRACT_MS: number;
    var RETRACT_MS_PER_PIXEL: number;
    var BEND_MS: number;
    var HAND_MS: number;
    var DROP_MS: number;
    var TIGHTEN_MS: number;
    var SAME_BEND: number;
    var CLICK_LENGTH: number;
}
declare var game: {};
declare class Game extends PIXI.Container {
    sessionId: any;
    backgroundNetworkTimeout: number | null;
    replay: any;
    settings: any;
    clients: {};
    numClients: number;
    trackIndex: number;
    zombieCountdownAnnouncement: any;
    zombieWaveState: {
        active: any;
        wave: any;
        next: any;
        ended: any;
    } | null;
    spiderSprites: Map<any, any>;
    canvas: Canvas;
    manager: Manager;
    onKeyDownListener: (b: any) => void;
    onKeyUpListener: (b: any) => void;
    onDisplayAdButton: any;
    mode: any;
    mutePref: boolean;
    readyToSpawn: boolean;
    lastSentControls: number | null;
    inputSeq: number;
    lastSentPointer: number;
    lastSentFacing: number;
    hud: Hud;
    lastInputUpdateTime: number;
    reticle: PIXI.Sprite;
    busyTimeout: number | null;
    reticleLine: PIXI.Sprite | undefined;
    throwIndicator: PIXI.Graphics;
    finalFrameFrozen: boolean;
    gameover: boolean;
    finalFrameRemainingMs: number | null;
    lastNetworkUpdateAt: number;
    debugDrawEnabled: boolean;
    clientDebugEnabled: boolean;
    debugDrawLegend: any;
    input: InputState;
    touchControls: TouchControls;
    touchInputChanged: boolean;
    interpreter: Interpreter;
    onShowConsoleListener: () => void;
    onHideConsoleListener: () => void;
    onGameDataMap: {
        [x: string]: (b: any) => void;
    };
    gameStatusMap: {
        [GameStatus.Player.JOIN]: (b: any) => void;
        [GameStatus.Player.LEAVE]: (b: any) => void;
        [GameStatus.Player.SPEC]: (b: any) => void;
        [GameStatus.Player.LIST]: (b: any) => void;
        [GameStatus.Game.RUNNING]: (b: any) => void;
        [GameStatus.Game.PAUSED]: (b: any) => void;
        [GameStatus.Game.GAMEOVER]: (b: any) => void;
        [GameStatus.Game.COUNTDOWN]: (b: any) => void;
        [GameStatus.Game.LEADER]: (b: any) => void;
        [GameStatus.Game.TEAM]: (b: any) => void;
        [GameStatus.Game.DAMAGE]: (b: any) => void;
        [GameStatus.Settings.WORLD]: (b: any) => void;
    };
    player: any;
    wheelListener: (a: any) => void;
    grappleRopeView: GrappleRopeView | undefined;
    throwHeldSince: number | null | undefined;
    lastAttackViewTime: number | undefined;
    fireHeld: boolean | undefined;
    lastSpiderKeys: any;
    lastSpiderInputAt: number | undefined;
    spiderWebs: SpiderWebSprites | undefined;
    localSpider: any;
    roleChangeAt: any;
    joinSpawnAt: any;
    lastRoleTimerSecond: any;
    gameName: any;
    flagHolderSlots: {
        name: string;
        local: boolean;
    }[] | undefined;
    flagHolders: null[] | undefined;
    touchLayout: any;
    touchState: {} | undefined;
    chatReportListener: any;
    guestRulesSent: any;
    constructor(a: any);
    applyDisplaySettings(): void;
    onStatus(a: any): void;
    mute(a: any): void;
    step(a: any): void;
    static isChargedThrowable(a: any): boolean;
    updateThrowIndicator /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateConnectionWarning(): void;
    showReticleLine(): void;
    hideReticleLine(): void;
    dispatchInput(a?: boolean, b?: number): void;
    dispatchSpiderInput(): void;
    onSpiderSnapshot(a: any): void;
    updateSpiderSprites(a: any): void;
    clearSpiders(): void;
    predictFireFeedback(a: any, b?: number): void;
    onBinData(a: any): void;
    processBackgroundNetwork(): void;
    onData(a: any): void;
    onResync(a: any): void;
    onChatRefused(a: any): void;
    onInfo(a: any): void;
    onDebug(a: any): void;
    onFireworks(a: any): void;
    onWaypoints(a: any): void;
    onMessage(a: any): void;
    setSpectator(a: any): void;
    setParticipant /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onRoleStatus(a: any): void;
    updateRoleTimers(): void;
    updateEscapeRoleAction(a?: number): void;
    applyStats(a: any): void;
    onDamageStats(a: any): void;
    onLeaderboardStats(a: any): void;
    inCompetitiveMatch(): boolean;
    applySettings(a: any): void;
    playerJoined /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onMouseWheel(a: any): void;
    onTeamStatus(a: any): void;
    playerLeft(a: any): void;
    shutdown(): void;
    pauseGame(): void;
    resumeGame(): void;
    freezeFinalFrame(): void;
    endGame(a: any): void;
    buildVictoryScene(a: any): boolean | null;
    onStartNewGame(): void;
    onNextGameCountdown(a: any): void;
    onLeaderStatus(a: any): void;
    focus(): void;
    onPlayerSpawn(): void;
    onPlayerDeath(a: any): void;
    updateFlagHolders(): void;
    onPlayerScore(a: any): void;
    onDbRoundEnd(a: any): void;
    displayHelp(): void;
    onPlayerCombo(): void;
    onPlayerSpree(): void;
    onUpdateEnvironment(): void;
    onSelectItem(a: any): void;
    onModelMessage(a: any): void;
    onKeyUp(a: any): void;
    getBindingKey(a: any): any;
    isZombieSurvivalObserver(): boolean;
    canCycleTrackedPlayers(): any;
    canZoomCamera(a?: Player | null): any;
    getTrackablePlayerIds(): any[];
    cycleTrackedPlayer(): void;
    onMouseDown(a: any): void;
    onZombieWave(a: any): void;
    isEventFromDisplayObject /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    onMouseUp(a: any): void;
    pressMouseButton /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    releaseBinding(a: any, b?: any): void;
    onTriggerReleased(): void;
    onMouseMove(a: any): void;
    onRightDown(a: any): void;
    onRightUp(a: any): void;
    onKeyDown(a: any): void;
    requestDisplayChatBubble(): void;
    requestHideChatBubble(): void;
    syncTouchControls(): void;
    editTouchLayout(): void;
    updateTouchState(a: any): void;
    onTouchSpectator(a: any, b?: number, c?: number): void;
    chatReporter /** @param {any} a @param {any} [b] */(a: any, b?: any): (() => void) | null;
    onTouchInterface(a: any): void;
    onEscapeMenuAccess(): void;
    onMute(a: any): void;
    onCmdMessage(a: any): void;
    onCmdClear(): void;
    onCmdShutdown(): void;
    onCmdLoad(a: any): void;
    onCmdReady(): void;
    onCmdSpawn(): void;
    onCmdPause(): void;
    onCmdSpectate(): void;
    onCmdJoin(): void;
    onCmdSuicide(): void;
    onCmdLogin(a: any): void;
    onCmdClients(): void;
    onCmdCommands(): void;
    onCmdAccountPunishment /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onCmdKick(a: any): void;
    onCmdBalance(): void;
    onCmdParams(): void;
    onCmdMemStats(): void;
    onCmdWave(): void;
    onCmdSalute(): void;
    onCmdMagic(): void;
    onCmdToss(): void;
    onCmdFireworks(): void;
    emitAnimationCommand(a: any): void;
    onCmdLogPerf(): void;
    onCmdSpawnBot(a: any): void;
    onCmdDisableBots(a: any): void;
    onCmdImmortal(a: any): void;
    onCmdInvasion(a: any): void;
    onCmdHostile(a: any): void;
    onCmdWaypoints(): void;
    onCmdDebug(): void;
    onCmdRecord(a: any): void;
    onCmdDebugClient(): void;
    setDebugDrawEnabled(a: any): boolean;
    onCmdDebugDraw(): void;
    resize(): void;
    onShowConsole(): void;
    onHideConsole(): void;
}
declare namespace Game {
    var ZOMBIE_COUNTDOWN_MILESTONES: number[];
    var CONNECTION_PROBLEM_MS: number;
    var THROW_INDICATOR_START: number;
    var THROW_INDICATOR_LENGTH: number;
    var INFO_ZS_WAITING_FOR_WAVE: string;
    var GetVictoryWeapon: (a: any, b?: any) => any;
    var formatElapsedTime: (a: any) => string;
    var Muted: Set<any>;
    var MuteScope: any;
    var GetMuteIdentity: (a: any) => any;
    var LoadMutedPlayers: () => void;
    var IsPlayerMuted: (a: any) => boolean;
    var SetPlayerMuted: (a: any, b?: any) => void;
    var WAYPOINTS_PROTOCOL_TYPE: string;
    var getDataType: (a: any) => any;
    var MODE_CTF: string;
    var MODE_DM: string;
    var MODE_PB: string;
    var MODE_TDM: string;
    var MODE_DB: string;
    var MODE_TR: string;
    var MODE_1V1: string;
    var MODE_TOURNAMENT: string;
    var MODE_ZS: string;
    var TEAM_MODES: string[];
    var MATCH_END: string;
    var MATCH_START: string;
    var ANALYTICS_ROLE: string;
    var MODE_MAP: {
        [Game.MODE_CTF]: string;
        [Game.MODE_DM]: string;
        [Game.MODE_PB]: string;
        [Game.MODE_TDM]: string;
        [Game.MODE_DB]: string;
        [Game.MODE_TR]: string;
        [Game.MODE_1V1]: string;
        [Game.MODE_TOURNAMENT]: string;
        [Game.MODE_ZS]: string;
    };
    var MODE_ICON_MAP: {
        [x: string]: string;
    };
    var MODE_TITLES: {
        [Game.MODE_CTF]: string;
        [Game.MODE_DM]: string;
        [Game.MODE_PB]: string;
        [Game.MODE_TDM]: string;
        [Game.MODE_DB]: string;
        [Game.MODE_TR]: string;
        [Game.MODE_1V1]: string;
        [Game.MODE_TOURNAMENT]: string;
        [Game.MODE_ZS]: string;
    };
    var EVENT_DEATH: string;
    var RankTitles: string[];
    var MapSkillToIndex: (a: any) => number;
    var MapSkillToTitle: (a: any) => string;
    var MapEventWepToId: (a: any) => string;
    var MapEventWepToIcon: (a: any, b?: boolean) => true | null;
    var MapItemToIcon: (a: any) => any;
    var GetWeaponCustomization: (a: any, b?: any) => any;
    var WeaponMapping: {
        "-1": string;
        213: string;
        204: string;
        24: string;
        226: string;
        25: string;
        22: string;
        20: string;
        23: string;
        26: string;
        27: string;
        28: string;
        21: string;
        29: string;
        30: string;
        31: string;
        33: string;
        34: string;
        35: string;
        36: string;
        37: string;
        39: string;
        40: string;
        41: string;
        230: string;
        231: string;
        50: string;
        232: string;
        51: string;
        233: string;
        234: string;
        38: string;
        300: string;
    };
}
declare var serverdetailmenu: {};
declare class ServerDetailMenu extends Feature {
    isPrivate: boolean;
    isRanked: boolean;
    isCustom: boolean;
    maps: any[];
    drops: any[];
    weapons: any[];
    mode: any;
    serverId: string;
    serverName: string;
    currentMap: any;
    oy: number;
    ox: number;
    panelWidth: number;
    panelHeight: number;
    background: any;
    headerLine: PIXI.Graphics;
    summaryPanel: any;
    weaponPanel: any;
    mapPanel: any;
    dropPanel: any;
    closeButton: ImgButton;
    serverListingTitle: PIXI.Text;
    weaponListContainer: PIXI.Container<PIXI.ContainerChild>;
    weaponListTableContainerMask: PIXI.Graphics;
    weaponListTableContainer: PIXI.Container<PIXI.ContainerChild>;
    weaponSelectionListScrollbar: SelectionListScrollbar;
    mapListContainer: PIXI.Container<PIXI.ContainerChild>;
    mapListTableContainerMask: PIXI.Graphics;
    mapListTableContainer: PIXI.Container<PIXI.ContainerChild>;
    mapSelectionListScrollbar: SelectionListScrollbar;
    dropListContainer: PIXI.Container<PIXI.ContainerChild>;
    dropListTableContainerMask: PIXI.Graphics;
    dropListTableContainer: PIXI.Container<PIXI.ContainerChild>;
    dropSelectionListScrollbar: SelectionListScrollbar;
    modeIcon: PIXI.Sprite;
    regionIcon: PIXI.Sprite;
    serverTitleLabel: PIXI.Text;
    weaponTypeLabel: PIXI.Text;
    mapLabel: PIXI.Text;
    dropLabel: PIXI.Text;
    privateIcon: PIXI.Sprite;
    rankedIcon: PIXI.Sprite;
    customIcon: PIXI.Sprite;
    activePlayersText: PIXI.Text;
    shurikenLabel: PIXI.Text;
    shurikenIcon: PIXI.Sprite;
    passwordLabel: PIXI.Text;
    passwordField: InputField;
    joinButton: ProfileActionButton;
    spectateButton: ProfileActionButton;
    spectateIcon: PIXI.Sprite;
    detailsRequest: {} | undefined;
    mapImage: PIXI.Sprite | undefined;
    mapPreviewExpanded: boolean | undefined;
    constructor();
    show(a: any): Promise<void>;
    loadMapImage(a: any): Promise<void>;
    onImageLoaded(a: any): void;
    layoutMapPreview(): void;
    filterMaps(a: any): void;
}
declare namespace ServerDetailMenu {
    var drawDisplayRowBackground: (a: any, b: any, c: any, d?: boolean) => void;
}
declare class WeaponDisplayTableRow extends PIXI.Container {
    id: any;
    index: any;
    interactive: boolean;
    selected: any;
    background: PIXI.Graphics;
    icon: any;
    nameText: PIXI.Text;
    constructor(a: any, b?: any, c?: any, d?: any);
}
declare class MapDisplayTableRow extends PIXI.Container {
    id: any;
    index: any;
    interactive: boolean;
    selected: any;
    background: PIXI.Graphics;
    icon: PIXI.Sprite;
    nameText: PIXI.Text;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any);
}
declare namespace MapDisplayTableRow {
    var HOVER: string;
    var HOVER_END: string;
}
declare class DropDisplayTableRow extends PIXI.Container {
    id: any;
    index: any;
    interactive: boolean;
    selected: any;
    background: PIXI.Graphics;
    icon: any;
    nameText: PIXI.Text;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any);
}
declare var guestprofilemenu: {};
declare class GuestProfileMenu extends Feature {
    panelWidth: number;
    panelHeight: number;
    background: any;
    formPanel: any;
    headerLine: PIXI.Graphics;
    ox: number;
    oy: number;
    closeButton: ImgButton;
    guestProfileTitle: PIXI.Text;
    registerTitle: PIXI.Text;
    registerDesc: PIXI.Text;
    loginButton: LoginActionButton;
    registerButton: LoginActionButton;
    constructor();
    setTitle(a: any): void;
    show(): Promise<void>;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare var highscoremenu: {};
declare class HighscoreMenu extends Feature {
    constructor();
    load(): Promise<void>;
    update(): void;
    refresh(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace HighscoreMenu {
    var DISPLAY_SKILL: string;
    var DISPLAY_EXPERIENCE: string;
}
declare var rewardgoldfx: {};
declare class RewardGoldFX extends PIXI.Container {
    eventMode: string;
    cursor: string;
    onComplete: any;
    phase: number;
    areaHeight: number;
    areaWidth: number;
    areaY: number;
    stage: PIXI.Container<PIXI.ContainerChild>;
    clip: PIXI.Graphics;
    backdrop: PIXI.Graphics;
    glow: PIXI.Sprite;
    rays: PIXI.Sprite;
    rings: PIXI.Graphics[];
    shadow: PIXI.Graphics;
    chest: any;
    mouthGlow: PIXI.Sprite;
    coinLayer: PIXI.Container<PIXI.ContainerChild>;
    coins: any[];
    particles: ParticleContainer;
    counterGlow: PIXI.Sprite;
    counterIcon: PIXI.Sprite;
    counter: PIXI.Text;
    counterTextWidth: number;
    caption: PIXI.Text;
    flash: PIXI.Graphics;
    hitArea: PIXI.IHitArea | null | undefined;
    chestScale: number | undefined;
    centerX: number | undefined;
    baseY: any;
    mouthX: number | undefined;
    mouthY: number | undefined;
    amount: number | undefined;
    coinValue: number | undefined;
    coinCount: number | undefined;
    throwDuration: number | undefined;
    displayed: number | undefined;
    collected: number | undefined;
    caught: any;
    launched: any;
    shownValue: any;
    time: number | undefined;
    outroTime: number | undefined;
    finaleTime: number | undefined;
    dropY: number | undefined;
    nextTrail: number | undefined;
    nextMote: number | undefined;
    flashAlpha: number | undefined;
    counterPunch: number | undefined;
    mouthPulse: number | undefined;
    tiltV: number | undefined;
    tilt: number | undefined;
    squashV: number | undefined;
    squash: number | undefined;
    dropV: number | undefined;
    lastSound: number | undefined;
    constructor();
    static glowTexture(): any;
    static raysTexture(): any;
    setArea /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    layoutCounterIcon(): void;
    play(a: any): void;
    stop(): void;
    skip(): void;
    coinLaunchTime(a: any): number;
    acquireCoin(): any;
    releaseCoin(a: any): void;
    launchCoin(a: any): void;
    positionCoin(a: any): void;
    catchCoin(a: any): void;
    startFinale(): void;
    startOutro(): void;
    finish(): void;
    spark(a: any, b: any, c: any, d: any, e: any, f: any, g?: boolean, h?: number, k?: number): void;
    static playGold /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setCounterValue(a: any): void;
    update(a?: number): void;
    updateChest(a: any): void;
    landChest(a: any): void;
    updateLight(a: any): void;
    updateCounter(a: any): void;
    static elasticOut(a: any): number;
}
declare namespace RewardGoldFX {
    var PHASE_IDLE: number;
    var PHASE_PLAY: number;
    var PHASE_FINALE: number;
    var PHASE_OUTRO: number;
    var THROW_START: number;
    var HOLD: number;
    var OUTRO: number;
    var RAY_COUNT: number;
    var CHEST_BASE: number;
    var MOUTH_DEPTH: number;
    var glowCache: any;
    var raysCache: any;
}
declare var rewardsmenu: {};
declare class RewardsMenu extends Feature {
    panelWidth: number;
    panelHeight: number;
    background: any;
    requestId: number;
    warningTimeout: number | null;
    title: PIXI.Text;
    description: any;
    closeButton: ImgButton;
    cards: any[];
    rewardFX: RewardGoldFX;
    treasureIcon: any;
    totalIcon: PIXI.Sprite | undefined;
    totalAmount: any;
    statusText: any;
    rewardButton: LobbyActionButton | undefined;
    statusWidth: number | undefined;
    loadFailed: boolean | undefined;
    readyCount: any;
    readyGold: any;
    constructor();
    createClaimBar(): void;
    attachRewardFX(): void;
    update(a?: number): void;
    displayRewardDialog(a: any): void;
    displayRegular(): void;
    hide(): void;
    setStatus(a: any, b?: any): void;
    clearWarning(): void;
    displayWarning(a?: any): void;
    triggerRewardedBreak(): void;
    claimRewards(): Promise<void>;
    disableRewardButton(): void;
    enableRewardButton(): void;
    show(): Promise<void>;
    setRewards(a: any, b?: string): void;
    showReadyStatus(): void;
}
declare namespace RewardsMenu {
    var LAYOUT: {
        width: number;
        height: number;
        top: number;
        x: number;
        contentWidth: number;
        cardY: number;
        cardHeight: number;
        cardGap: number;
        barY: number;
        barHeight: number;
        chestSize: number;
        buttonWidth: number;
        buttonHeight: number;
    };
}
declare class RewardCard extends PIXI.Container {
    type: any;
    cardWidth: any;
    cardHeight: any;
    eventMode: string;
    background: PIXI.Graphics;
    icon: any;
    title: any;
    glow: PIXI.Sprite;
    coin: PIXI.Sprite;
    amount: any;
    description: any;
    readyIcon: any;
    status: any;
    defaultGold: any;
    constructor(a: any, b?: any, c?: any);
    setState(a: any, b?: any): void;
}
declare namespace RewardCard {
    var LOADING: string;
    var WAITING: string;
    var READY: string;
    var FOOTER_HEIGHT: number;
    var TYPES: string[];
    var INFO: {
        day: {
            title: string;
            description: string;
            gold: number;
            icon: string;
        };
        "10m": {
            title: string;
            description: string;
            gold: number;
            icon: string;
        };
        "30m": {
            title: string;
            description: string;
            gold: number;
            icon: string;
        };
    };
}
declare var pvpresultmenu: {};
declare class PVPResultMenu extends Feature {
    panelWidth: number;
    background: any;
    vsTitle: any;
    infoText: any;
    detailText: any;
    ratingText: any;
    goldText: any;
    newRatingText: any;
    visualizer: Visualizer;
    promoText: any;
    promoBadgeLeft: PIXI.Sprite;
    promoBadgeRight: PIXI.Sprite;
    rankArrow: any;
    rankText: any;
    closeButton: ImgButton;
    cancelButton: ProfileActionButton;
    resultRequest: number;
    constructor();
    addPanel /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    addText(a: any, b: any, c: any, d: any, e?: any, f?: any): any;
    addIcon /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    addRankBadge(a: any): PIXI.Sprite;
    fitText /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setOutcome(a: any, b: any, c?: any): void;
    update(a?: number): void;
    hide(): void;
    show(): Promise<void>;
}
declare var mapcontentpanel: {};
declare const MAP_TYPES: {
    all: string;
    dm: string;
    tdm: string;
    ctf: string;
    db: string;
    tr: string;
    zs: string;
    pb: string;
}, mapType: (a: any) => any, CONTENT_STATES: {
    pending: string;
    rejected: string;
    unpublished: string;
}, contentState: (a: any) => any, SUBMITTED_NOTICE = "Your submission has been received and is awaiting approval. Other players can see it once an administrator has approved it.";
declare class MapMenuSurface extends PIXI.Container {
    request: number;
    active: boolean;
    element: HTMLElement;
    syncPosition: () => void;
    frame: number;
    notice: string | undefined;
    savedCursors: any[] | undefined;
    constructor();
    occluderClip(): string;
    node(a: any, b?: string, c?: HTMLElement): any;
    control(a: any, b: any, c?: HTMLElement): any;
    toggle(a: any, b: any, c: any, d?: HTMLElement): any;
    message(a: any): void;
    takeNotice(): string | undefined;
    showNotice(a: any): void;
    submission(a: any, b: any, c?: string): void;
    check(a: any): any;
    imageUrl(a: any): string;
    date(a: any): string;
    size(a: any): string;
    useNativeCursor(a: any): void;
    releaseNativeCursor(): void;
    stars(a: any, b: any, c?: string): any;
    ratingPicker /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    show(): void;
    hide(): void;
    destroy(a: any): void;
}
declare class MapContentPanel extends MapMenuSurface {
    tab: string;
    privatePage: number;
    page: number;
    mode: string;
    search: string;
    sort: string;
    reviewPage: number;
    detailTab: string;
    status: any;
    rowCount: any;
    preview: any;
    constructor();
    show(): void;
    load(): Promise<void>;
    openMap(a: any): Promise<void>;
    startTest /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<void>;
}
declare var mappublishpanel: {};
declare class MapPublishPanel extends MapMenuSurface {
    status: any;
    show(): Promise<void>;
}
declare var weaponcontentpanel: {};
declare const GEAR_TYPES: {
    hair: string;
    face: string;
    torso: string;
    belt: string;
    armleftupper: string;
    armleftlower: string;
    armleftlower_flip: string;
    armrightupper: string;
    armrightlower: string;
    armrightlower_flip: string;
    legleftupper: string;
    legleftlower: string;
    legrightupper: string;
    legrightlower: string;
    primary: string;
    secondary: string;
    weapon: string;
    weaponreload: string;
    weaponclip: string;
}, gearPrefix: (a: any) => any, gearData: (a: any) => any, gearKey: (a: any) => string;
declare class ContentGearPreview {
    surface: any;
    images: Map<any, any>;
    pending: Map<any, any>;
    registrations: any[];
    visualizer: Visualizer | null | undefined;
    disposed: boolean | undefined;
    constructor(a: any);
    texture(a: any): Promise<any>;
    loadTexture /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<any>;
    image(a: any): Promise<any>;
    itemImage(a: any): any;
    clearRegistrations(): void;
    show /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): Promise<void>;
    destroy(): void;
}
declare class GearMenuSurface extends MapMenuSurface {
    previewRenderer: ContentGearPreview | null | undefined;
    zoom: {
        element: any;
        image: any;
        caption: any;
        scale: number;
    } | null | undefined;
    status: any;
    constructor();
    check(a: any): any;
    reset(): void;
    zoomable(a: any, b: any, c: any, d?: boolean): void;
    showZoom /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    layoutZoom(): void;
    hideZoom(): void;
    hide(): void;
    gearSubmission(a: any): {
        status: any;
        version: any;
        reason: any;
    } | null;
    statusNode(a: any): void;
    drawPreview(a: any, b: any, c?: any[], d?: any, e?: number): Promise<void>;
}
declare class WeaponContentPanel extends GearMenuSurface {
    tab: string;
    page: number;
    type: string;
    search: string;
    sort: string;
    selectedGear: any;
    wholeSet: boolean | undefined;
    constructor();
    show(): void;
    load(): Promise<void>;
    openGear(a: any, b?: boolean, c?: number): Promise<void>;
    reviewForm /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    reset(): void;
}
declare class GearPublishPanel extends GearMenuSurface {
    show(): Promise<void>;
}
declare var contentmenu: {};
declare class ContentMenu extends Feature {
    initial: boolean;
    onContentFocus: () => void;
    display: string;
    rewardToken: any;
    ox: number;
    oy: number;
    panelWidth: number;
    panelHeight: number;
    contentPanelX: number;
    contentPanelY: number;
    contentPanelWidth: number;
    contentPanelHeight: number;
    background: any;
    contentPanel: any;
    headerLine: PIXI.Graphics;
    contentTitle: PIXI.Text;
    weaponButton: ContentMenuTab;
    weaponLabel: PIXI.Text;
    mapsButton: ContentMenuTab;
    mapsLabel: PIXI.Text;
    mapsContainer: MapContentPanel;
    mapPublishContainer: MapPublishPanel;
    mapSectionTitle: PIXI.Text;
    weaponContainer: WeaponContentPanel;
    gearPublishContainer: GearPublishPanel;
    publishMapButton: ContentActionButton;
    publishGearButton: ContentActionButton;
    closeButton: ImgButton;
    contentActive: boolean | undefined;
    publishRequest: any;
    mapCredential: any;
    constructor();
    updateTabStates(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onpublishMapButtonPressed(): void;
    show(): Promise<void>;
    hide(): void;
    refreshPublishButton(): Promise<void>;
    update(): void;
    setMode(a: any): void;
    onCancelButtonReleased(): void;
}
declare namespace ContentMenu {
    var MAPS: string;
    var GEAR: string;
}
declare class ContentActionButton extends PIXI.Container {
    id: any;
    buttonWidth: number;
    buttonHeight: number;
    enabled: boolean;
    hovered: boolean;
    pressed: boolean;
    tintColor: any;
    interactive: boolean;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    accentGlyph: PIXI.Graphics;
    label: PIXI.Text;
    pressPointerId: any;
    constructor(a: any);
    setText(a: any): void;
    setTint(a: any): void;
    layoutContent(): void;
    draw(): void;
    onMouseDown(a: any): void;
    onMouseUp(a: any): void;
    onMouseOver(): void;
    onMouseOut(): void;
    disable(): void;
    enable(): void;
}
declare var layer: {};
declare class Layer extends PIXI.Container {
    analytics: any;
    mode: any;
    member: boolean;
    w: number;
    h: number;
    features: (ClanBrowserMenu | ClanMenu | ContentMenu | CustomizationMenu | GameMenu | GuestMenu | GuestProfileMenu | HighscoreMenu | LoadingMenu | LoginMenu | LogoutMenu | MemberBrowserMenu | MemberMenu | NewsMenu | PVPMenu | PVPResultMenu | PartnerMenu | ProfileMenu | RankingMenu | RegisterMenu | RenameMenu | RewardsMenu | ServerCreationMenu | ServerDetailMenu | ServerListMenu | TournamentMenu | UPResetMenu | UserMenu)[];
    updateFeatures: (CustomizationMenu | LoadingMenu | PVPMenu | PVPResultMenu | ProfileMenu | RewardsMenu | UserMenu)[];
    gameMenu: GameMenu;
    guestMenu: GuestMenu;
    memberMenu: MemberMenu;
    memberBrowserMenu: MemberBrowserMenu;
    clanBrowserMenu: ClanBrowserMenu;
    loginMenu: LoginMenu;
    registerMenu: RegisterMenu;
    upResetMenu: UPResetMenu;
    profileMenu: ProfileMenu;
    customizationMenu: CustomizationMenu;
    userMenu: UserMenu;
    rankingMenu: RankingMenu;
    newsMenu: NewsMenu;
    pvpMenu: PVPMenu;
    tournamentMenu: TournamentMenu;
    partnerMenu: PartnerMenu;
    serverListMenu: ServerListMenu;
    serverCreationMenu: ServerCreationMenu;
    clanMenu: ClanMenu;
    loadingMenu: LoadingMenu;
    renameMenu: RenameMenu;
    logoutMenu: LogoutMenu;
    serverDetailMenu: ServerDetailMenu;
    guestProfileMenu: GuestProfileMenu;
    highscoreMenu: HighscoreMenu;
    rewardsMenu: RewardsMenu;
    pvpResultMenu: PVPResultMenu;
    contentMenu: ContentMenu;
    mainMenuHides: (ClanBrowserMenu | ClanMenu | ContentMenu | CustomizationMenu | GuestProfileMenu | LoadingMenu | LoginMenu | MemberBrowserMenu | NewsMenu | PVPMenu | PVPResultMenu | ProfileMenu | RankingMenu | RegisterMenu | RenameMenu | RewardsMenu | ServerCreationMenu | ServerDetailMenu | ServerListMenu | UPResetMenu | UserMenu)[];
    achievementNotice: AchievementNotice;
    cursor: PIXI.Sprite;
    inputOverlay: PIXI.Sprite;
    interactive: boolean;
    onKeyDownListener: (a: any) => void;
    pendingLobbyShow: any;
    pendingLobbyJoin: any;
    lastAchievementCheck: number | undefined;
    achievementCheck: Promise<void> | null | undefined;
    setup: any;
    socialMenu: SocialMenu | undefined;
    constructor();
    setupEventRouting(): void;
    registerAnalyticsPanels(): void;
    setMode(a: any): Promise<void>;
    updateCredentialsIfExpired(a?: boolean): Promise<void>;
    onKeyDown(a: any): void;
    closePages(): void;
    setModeGame(): void;
    setModeMenu(): void;
    bindGameLobby(a: any): void;
    onGameLobbyState(): void;
    onGameLobbyNotice(a: any): void;
    onGameLobbyStart(a: any): void;
    onServerListJoinLobby /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onLobbyInvitationAccept(a: any): void;
    onFriendJoin(a: any): Promise<void>;
    update(a: any): void;
    checkAchievements(a?: boolean): Promise<void>;
    openAchievements(a: any): void;
    openProfileTab(a: any): void;
    dismissAchievementNotice(): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onLoginSubmit(a: any): Promise<void>;
    applyGuestSetup(): void;
    applyMemberSetup(): void;
    hideFeature(a: any): void;
    onLoginShow(): void;
    onLoginCancel(): void;
    onRegisterShow(): void;
    onRegisterCancel(): void;
    onLogout(): void;
    onAccountDeactivateLogout(): void;
    onRegisterSubmit(a: any): Promise<void>;
    onRecoverShow(): void;
    onRecoverCancel(): void;
    onRecoverSubmit(a: any): Promise<void>;
    onProfileShow(): void;
    onGuestCustomizationAccess(): void;
    onGuestProfileHide(): void;
    onSettingsAccess(): void;
    onSettingsHide(): void;
    onContentAccess(): void;
    onContentCancel(): void;
    onProfileAccess(): void;
    onProfileCancel(): void;
    onProfileRename(a: any): Promise<void>;
    onSocialmenuJoinClan(): Promise<void>;
    onProfileLeaveClan(): Promise<void>;
    onProfileCreateClan(): Promise<void>;
    onServerCreationShow(): void;
    onServerCreationInit(): void;
    onServerCreationClose(): void;
    onServerCreationRegion(a: any): void;
    onServerCreationJoinLobby(): void;
    onServerCreationInitSession(a: any): void;
    onServerListingShow(): void;
    onServerListClose(): void;
    onServerListRefresh(): void;
    onServerListJoinGame(a: any, b: any, c: any, d?: boolean): Promise<void>;
    showLoading(): void;
    onJoinGameMode(): void;
    onServerCreationJoinGame(a: any, b: any, c: any, d?: boolean): void;
    onCustomizationShow(): void;
    onCustomizationCancel(): void;
    onUserAccess(a: any, b?: string, c?: any): void;
    onUserCancel(): void;
    returnToPage(): void;
    onUserUnfriend(): void;
    onRankingShow(): void;
    onMemberShow(): void;
    onMemberCancel(): void;
    onClanBrowserShow(): void;
    onClanBrowserCancel(): void;
    onRankingCancel(): void;
    onLoadingCancel(): void;
    onChatAccess(): void;
    onNewsAccess(): void;
    onPVPAccess(): void;
    onTournamentAccess(a?: any): void;
    onTournamentHide(): void;
    onPVPStart(a: any): void;
    onPVPCancel(): void;
    onPVPConnectionError(a: any): void;
    onNewsCancel(): void;
    onPartnerShow(): void;
    onPartnerCancel(): void;
    onMenuPanelAccess(a: any): void;
    onMenuAccess(): void;
    onClanAccess(a: any): void;
    onClanCancel(): void;
    onServerCreateResult(a: any): void;
    onServerReject(a: any): void;
    onServerFull /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onConnectionError(): void;
    onServerAuthFailed(): Promise<void>;
    onRenameAccess(): void;
    onRenameCompleted(): Promise<void>;
    onRenameCancel(): void;
    onLogoutAccess(a?: boolean): void;
    onLogoutCancel(): void;
    onServerDetailAccess(a: any): void;
    onServerDetailCancel(): void;
    onRewardsAccess(): void;
    onRewardsCancel(): void;
    onRewardsClaimed /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onRewardedAdFinished(a: any): void;
    onRewardedShopAdFinished(a: any, b?: boolean): void;
    onPVPMatch(a: any): void;
    onPVPTryConnect(): Promise<void>;
    onPVPConnect(): void;
    onPVPDisconnect(a: any): void;
    onPVPStartCountdown(): void;
    onPVPCancelCountdown(): void;
    onPVPResultAccess(): void;
    onPVPResultCancel(): void;
    addInputOverlay(): void;
}
declare namespace Layer {
    var MODE_MENU: string;
    var MODE_GAME: string;
    var SETUP_GUEST: string;
    var SETUP_MEMBER: string;
    var reportGuestCredentialLimit: (a?: any) => void;
    interface Events {
        DISCONNECT: string;
        LOGIN_ACCESS: string;
        LOGIN_SUBMIT: string;
        LOGIN_CANCEL: string;
        LOGOUT: string;
        RECOVER_ACCESS: string;
        RECOVER_SUBMIT: string;
        RECOVER_CANCEL: string;
        REGISTER_ACCESS: string;
        REGISTER_SUBMIT: string;
        REGISTER_CANCEL: string;
        PROFILE_ACCESS: string;
        PROFILE_CANCEL: string;
        PROFILE_RENAME: string;
        HIDE_MENU: string;
        SHOW_MENU: string;
        UPDATE_CREDENTIAL: string;
        CONTENT_ACCESS: string;
        CONTENT_CANCEL: string;
        CUSTOMIZATION_ACCESS: string;
        CUSTOMIZATION_CANCEL: string;
        USER_ACCESS: string;
        USER_CANCEL: string;
        USER_UNFRIEND: string;
        RANKING_ACCESS: string;
        RANKING_CANCEL: string;
        MEMBER_ACCESS: string;
        MEMBER_CANCEL: string;
        NEWS_ACCESS: string;
        NEWS_CANCEL: string;
        PVP_ACCESS: string;
        PVP_CANCEL: string;
        PVP_CONNECT: string;
        PVP_START: string;
        TOURNAMENT_ACCESS: string;
        PVP_START_COUNTDOWN: string;
        PVP_CANCEL_COUNTDOWN: string;
        PARTNER_ACCESS: string;
        PARTNER_CANCEL: string;
        LEAVE_CLAN: string;
        CREATE_CLAN: string;
        CLAN_ROLE_CHANGE: string;
        JOIN_CLAN: string;
        JOIN_GAME: string;
        SWITCH_GAME: string;
        WATCH_REPLAY: string;
        JOIN_GAME_FAIL: string;
        JOIN_SERVER: string;
        CREATE_SERVER: string;
        SERVER_LIST_REFRESH: string;
        SERVER_LIST_CANCEL: string;
        SERVER_CREATION_CANCEL: string;
        SERVER_CREATION_INIT: string;
        SERVER_CREATION_REGION: string;
        SERVER_CREATION_JOIN_LOBBY: string;
        SERVER_CREATION_SESSION_INIT: string;
        SERVER_CREATED: string;
        LOADING_CANCEL: string;
        CLAN_BROWSER_ACCESS: string;
        CLAN_BROWSER_CANCEL: string;
        CLAN_ACCESS: string;
        CLAN_CANCEL: string;
        RENAME_ACCESS: string;
        RENAME_SUBMIT: string;
        RENAME_CANCEL: string;
        RENAME_COMPLETED: string;
        LOGOUT_CANCEL: string;
        LOGOUT_ACCESS: string;
        DISPLAY_HELP: string;
        MUTE_TOGGLE: string;
        SERVER_DETAIL_ACCESS: string;
        SERVER_DETAIL_CANCEL: string;
        MENU_ACCESS: string;
        MENU_PANEL_ACCESS: string;
        GUEST_PROFILE_HIDE: string;
        SETTINGS_ACCESS: string;
        SETTINGS_HIDE: string;
        ESCAPE_MENU_ACCESS: string;
        REWARDS_ACCESS: string;
        REWARDS_CLAIMED: string;
        REWARDS_CANCEL: string;
        PVP_RESULT_CANCEL: string;
    }
    var Events: Events;
}
declare var replaycodec: {};
declare const REPLAY_TABLE_BITS = 18, REPLAY_INPUTS = 6, REPLAY_WEIGHT_SETS = 2048, REPLAY_LEARNING_RATE = 14, REPLAY_INITIAL_WEIGHT = 18350, REPLAY_ID_CHARS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", REPLAY_VELOCITY: {
    x: string;
    y: string;
}, REPLAY_INT = 0, REPLAY_DECIMAL = 1, REPLAY_ID = 2, REPLAY_STRING = 3, REPLAY_NULL = 4, REPLAY_FALSE = 5, REPLAY_TRUE = 6, REPLAY_ARRAY = 7, REPLAY_OBJECT = 8, REPLAY_FLOAT = 9, REPLAY_UNDEFINED = 10;
declare class ReplayBitCoder {
    decoding: any;
    table: Uint32Array<ArrayBuffer>;
    weights: Int32Array<ArrayBuffer>;
    hash: Int32Array<ArrayBuffer>;
    slots: Int32Array<ArrayBuffer>;
    inputs: Int32Array<ArrayBuffer>;
    bytes: Uint8Array<ArrayBuffer> | null;
    low: number;
    code: number;
    offset: number;
    high: number;
    constructor(a: any);
    start(a?: any): void;
    next(): any;
    bit /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): null;
    write(a: any): void;
    finish(): any;
}
declare namespace ReplayBitCoder {
    var SQUASH: Int16Array<ArrayBuffer>;
    var STRETCH: Int16Array<ArrayBuffer>;
    var RATE: Int32Array<ArrayBuffer>;
}
declare const curve$jscomp$3: number[];
declare let from$jscomp$9: number;
declare class ReplayNode {
    id: any;
    set: number;
    salt: number;
    motion: any;
    step: number;
    velocity: any;
    children: Map<any, any>;
    shapes: any[];
    shapeIds: Map<any, any>;
    shape: number;
    previousShape: number;
    shapeOf: Map<any, any>;
    entries: Map<any, any>;
    last: any;
    type: number;
    stride: number;
    flat: number;
    strided: number;
    errors: number[];
    target: any;
    followers: Map<any, any>;
    hits: number;
    constructor(a: any, b?: any);
}
declare class ReplayCodec {
    decoding: boolean;
    coder: ReplayBitCoder;
    exact: boolean | undefined;
    nodes: number | undefined;
    root: ReplayNode | undefined;
    strings: any[] | undefined;
    stringIds: Map<any, any> | undefined;
    kinds: any[] | undefined;
    kindNodes: Map<any, any> | undefined;
    at: any;
    near: number | undefined;
    size: any;
    tick: any;
    kind: any;
    previousKind: any;
    kindName: any;
    entryType: number | undefined;
    worldTick: any;
    constructor(a?: boolean);
    start(a?: any, b?: boolean): void;
    finish(): any;
    child /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    context /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    symbol /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
    number(a: any, b: any, c: any, d: any, e: any, f?: number): any;
    string(a: any): any;
    value /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): null;
    quantity /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): null;
    object(a: any, b: any, c: any, d?: any): number;
    kindNode(a: any): any;
    entity /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    operation(a: any): any;
    operations(a: any): any;
    message(a: any): any;
    entry(a: any): any;
    startSegment(a: any, b?: any): void;
    list(a?: number): number;
    item(a?: any): null;
    static idToNumber(a: any): number;
    static numberToId(a: any): string;
    static pack(a: any, b?: boolean): any;
    static unpack(a: any): null;
    static join(a: any): number;
    static split(a: any): any[][];
}
declare namespace ReplayCodec {
    var VERSION: number;
    var MAGIC: string;
    var HEADER: number;
    var MAP: number;
    var SEGMENT: number;
    var FRAME: number;
    var MESSAGE: number;
    var KEYFRAME: number;
    var END: number;
    var MAX_ITEMS: number;
    var MAX_STRING: number;
    var STEPS: {
        x: number;
        y: number;
        u: number;
        v: number;
        w: number;
        r: number;
        z: number;
        n: number;
        m: number;
        px: number;
        py: number;
    };
    var Encoder: TextEncoder;
    var Decoder: TextDecoder;
    var Float: DataView<ArrayBuffer>;
    var FloatBytes: Uint8Array<ArrayBuffer>;
}
declare var replayfile: {};
declare class ReplayFile {
    segments: {
        start: any;
        bytes: any;
    }[];
    info: any;
    map: string;
    length: number;
    constructor(a: any);
    static readMap(a: any): string;
    createMap(): any;
    segmentAt(a: any): number;
    get title(): any;
}
declare var replaysession: {};
declare class ReplaySession {
    file: any;
    mount: any;
    codec: ReplayCodec;
    game: any;
    time: number;
    target: any;
    playing: boolean;
    ended: boolean;
    speed: number;
    recoveredAt: number | null;
    view: {
        sid: any;
        x: any;
        y: any;
        scale: any;
        scaleTarget: any;
    } | null;
    quiet: boolean;
    next: any;
    forwarding: boolean | undefined;
    clockBase: number | undefined;
    segment: any;
    constructor(a: any, b?: any);
    close(): void;
    updateSound(): void;
    toggle(): void;
    changeSpeed(a: any): void;
    seek(a: any): void;
    open(a: any): void;
    readSegment(a: any): void;
    advanceEntry(): void;
    receive(a: any): void;
    forward(a: any): void;
    load(): void;
    loaded(): boolean;
    applyUntilTarget(a: any): boolean;
    drain(): void;
    arrive(): void;
    step(a: any): void;
    play(a: any): void;
    hold(a: any): void;
    stepGame(a: any): void;
    setClock(): void;
    static captureView(a: any): {
        sid: any;
        x: any;
        y: any;
        scale: any;
        scaleTarget: any;
    };
    restoreView(): void;
    static isPassing(a: any): boolean;
}
declare namespace ReplaySession {
    var VIEWER: string;
    var TICK_MS: number;
    var SPEEDS: number[];
    var FORWARD_TICKS: number;
    var RECENT_TICKS: number;
    var RECOVERY_TICKS: number;
    var LOAD_BUDGET_MS: number;
    var PLAY_BUDGET_MS: number;
    var MAX_FRAME_MS: number;
}
declare var replaybar: {};
declare class ReplayBar extends PIXI.Container {
    session: any;
    eventMode: string;
    background: PIXI.Graphics;
    title: any;
    clock: any;
    playIcon: PIXI.Graphics;
    playButton: PIXI.Container<PIXI.ContainerChild>;
    slowerButton: PIXI.Container<PIXI.ContainerChild>;
    speedLabel: any;
    fasterButton: PIXI.Container<PIXI.ContainerChild>;
    exitButton: PIXI.Container<PIXI.ContainerChild>;
    track: PIXI.Container<PIXI.ContainerChild>;
    trackLine: PIXI.Graphics;
    trackFill: PIXI.Graphics;
    handle: PIXI.Graphics;
    dragTime: number | null;
    onKeyDown: (e: any) => void;
    icon: any;
    layoutKey: any;
    hitArea: PIXI.IHitArea | null | undefined;
    trackWidth: number | undefined;
    constructor(a: any, b?: any);
    text /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    button /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Container<PIXI.ContainerChild>;
    static arrows(a: any): PIXI.Graphics;
    pressKey(a: any): void;
    drag(a: any): void;
    static formatTime(a: any): string;
    update(): void;
    drawPlayIcon(a: any): void;
    static placement(): {
        scale: number;
        width: number;
        height: number;
        narrow: boolean;
        x: number;
        y: number;
    };
    layout(): void;
    destroy(a: any): void;
}
declare namespace ReplayBar {
    var WIDTH: number;
    var HEIGHT: number;
    var NARROW: number;
    var NARROW_HEIGHT: number;
    var CORNER: number;
    var BUTTON: number;
    var SKIP_TICKS: number;
}
declare var assetloader: {};
declare class AssetLoader {
    target: any;
    dir: any;
    filesLoaded: number;
    totalFiles: number;
    onProgress: any;
    onComplete: any;
    constructor(a: any, b?: any);
    load(a: any): Promise<void>;
}
declare var protocol: {};
declare var Protocol: {
    CONNECT: string;
    CONNECTED: string;
    DISCONNECT: string;
    DISCONNECTED: string;
    ECHO: string;
    ECHO_RESP: string;
    INFO: string;
    SESSION: string;
    Session: {
        REGISTER: string;
        CREATE: string;
        CREATE_RESP: string;
        JOIN_MODE: string;
        JOIN_RESP: string;
        JOIN_GAME: string;
        LEAVE: string;
        LEAVE_RESP: string;
        LIST_GAMES: string;
        LIST_GAMES_RESP: string;
        CLIENT_AUTH: string;
        SHUTDOWN: string;
    };
    GAME: string;
    GAME_BIN: string;
    Game: {
        UPDATE: string;
        REQ: string;
        INPUT: string;
        INFO: string;
        MESSAGE: string;
        COMMAND: string;
        ACTION: string;
        STATUS: string;
        TRIGGER_RESPAWN: string;
        WAYPOINTS: string;
        DEBUG: string;
        TRANSFORM: string;
        MAP: string;
        RESYNC: string;
        SPIDER: string;
        FIREWORKS: string;
        CHAT_REPORT: string;
        CHAT_RULES: string;
    };
    SIGNAL_FULL: string;
};
declare var menubackground: {};
declare class MenuBackground extends PIXI.Container {
    interactive: boolean;
    interactiveChildren: boolean;
    eventMode: string;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    image: PIXI.Sprite | null;
    particleSeed: number;
    particleTime: number;
    viewportHeight: number;
    viewportWidth: number;
    particleLayer: PIXI.Container<PIXI.ContainerChild>;
    ambientParticles: PIXI.ParticleContainer<PIXI.IParticle>;
    sparkParticles: PIXI.ParticleContainer<PIXI.IParticle>;
    particles: {
        visual: PIXI.Particle;
        spark: boolean;
        glow: boolean;
        initialized: boolean;
    }[];
    snowBack: WinterSnowfall | undefined;
    snowFront: WinterSnowfall | undefined;
    imageLoading: Promise<void> | null | undefined;
    imagePanX: number | undefined;
    imagePanY: number | undefined;
    constructor();
    loadImage(): void;
    setImage(a: any): void;
    static getParticleTextures(): any;
    random(): number;
    resetParticle(a: any, b?: boolean): void;
    renderParticle(a: any): void;
    updateImagePosition(): void;
    update(a: any): void;
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    layoutImage /** @param {any} a @param {any} [b] */(a: any, b?: any): void;

    static ParticleTextures: any;}
declare namespace MenuBackground {
    var IMAGE_OVERSCAN: number;
    var PARTICLE_COUNT: number;
    var MOBILE_PARTICLE_COUNT: number;
    var SPARK_OFFSCREEN_MARGIN: number;
    var PAN_RANGE: number;
    var PAN_SPEED_X: number;
    var PAN_SPEED_Y: number;
}
declare var rendererfactory: {};
declare class RendererFactory {
    static CreateRepeatingTexture(a: any, b: any, c?: boolean): any;
    static SerializeError(a: any): {
        name: any;
        message: any;
        stack: any;
    };
    static GetWebGpuEnvironmentError(): Error | null;
    static LogRenderer(a: any): void;
    static UseCanvasTextureFormat(a: any): void;
    static InstallExactBatchTextures(): void;
    static GetBatchBindGroup /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number | PIXI.BindGroup;
    static CreateWebGl(a: any): Promise<PIXI.Application<PIXI.Renderer>>;
    static ConsumeRuntimeFallback(): boolean;
    static DisableWebGpuTemporarily(): void;
    static IsWebGpuTemporarilyDisabled(): boolean;
    static ConsumeRuntimeReport(): any;
    static InstallRuntimeFallback(a: any): void;
    static IsWebGpuRenderFailure(a: any): any;
    static Create(a: any, b?: boolean): Promise<boolean | PIXI.Application<PIXI.Renderer>>;
}
declare namespace RendererFactory {
    var CollidedBatchGroups: Map<any, any>;
    var RuntimeFallbackKey: string;
    var RuntimeReportKey: string;
    var WebGpuDisabledUntilKey: string;
    var WebGpuDisabledDurationMs: number;
}
declare var clientperformancetracker: {};
declare class ClientPerformanceTracker {
    enabled: boolean;
    windowStartedAt: any;
    totalSamples: number | undefined;
    totalMaxMs: number | undefined;
    totalTotalMs: number | undefined;
    renderSamples: number | undefined;
    renderMaxMs: number | undefined;
    renderTotalMs: number | undefined;
    physicsSteps: number | undefined;
    physicsSamples: number | undefined;
    physicsMaxMs: number | undefined;
    physicsTotalMs: number | undefined;
    updateSamples: number | undefined;
    updateMaxMs: number | undefined;
    updateTotalMs: number | undefined;
    constructor();
    setEnabled /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    reset(a: any): void;
    addSample /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getMetric(a: any): {
        samples: any;
        avgMs: number | null;
        maxMs: number | null;
    };
    record(a: any, b: any, c: any, d: any, e?: number): any;
    format(a: any): string;
    static round(a: any, b?: number): number;
}
declare namespace ClientPerformanceTracker {
    var REPORT_INTERVAL_MS: number;
}
declare var editorsession: {};
declare class EditorSession {
    static listen(a: any): () => void;
}
declare var magazineweaponsprite: {};
declare class MagazineWeaponSprite extends PIXI.Sprite {
    reloadDuration: any;
    stockTexture: PIXI.Texture<PIXI.TextureSource<any>>;
    loadedTexture: PIXI.Texture<PIXI.TextureSource<any>>;
    hasClip: boolean;
    clipDiscarded: boolean;
    reloading: boolean;
    magazineVariant: any;
    reloadClipOrigin: any;
    customTexture: any;
    reloadStartedAt: number | undefined;
    constructor(a: any, b: any, c?: {});
    applyMagazineTexture(): void;
    setCustomTexture(a: any): boolean;
    setAmmoState(a: any): void;
    setReloading(a: any, b?: boolean): void;
    updateReload(a: any): void;
    presentReload(): void;
    static Initialize(a: any): void;
}
declare namespace MagazineWeaponSprite {
    var Variants: Map<any, any>;
    var Definitions: ({
        key: string;
        bounds: number[];
        polygon: number[];
        externalClip?: undefined;
        assembleMagazine?: undefined;
    } | {
        key: string;
        externalClip: boolean;
        bounds: number[];
        polygon: number[];
        assembleMagazine?: undefined;
    } | {
        polygon?: undefined;
        key: string;
        externalClip: boolean;
        bounds: number[];
        assembleMagazine?: undefined;
    } | {
        polygon?: undefined;
        key: string;
        externalClip: boolean;
        assembleMagazine: boolean;
        bounds: number[];
    } | {
        polygon?: undefined;
        externalClip?: undefined;
        assembleMagazine?: undefined;
        key: string;
        bounds: number[];
    })[];
}
declare var audiopack: {};
declare const AudioPackURL = "js/dist/audio-fd9f03c93d371b7a.pack", AudioPackCompressedURL: string;
declare var audiofiles: {};
declare class AudioFiles {
    static Fetch(a: any): string;
    static ResolveOptions(a: any): any;
    static Load(): any;
    static LoadPack(): Promise<boolean>;
}
declare namespace AudioFiles {
    var Sources: any;
    var Folder: string;
    var Loading: any;
    var Silence: string;
}
declare var audiofx: {};
declare const MAX_SIMULTANEOUS_SOUND_INSTANCES = 3, MAX_SIMULTANEOUS_WEAPON_SOUND_INSTANCES = 10, RawHowl: typeof Howl;
declare function createCappedHowl(a: any, b?: number): Howl;
declare function createWeaponHowl(a: any): Howl;
declare const AudioEffects: {
    MainMenuAmbient: {
        audio: Howl;
    };
    ZombieHit: {
        audio: Howl;
    }[];
    ZombieDeath: {
        audio: Howl;
    }[];
    ZombieApproach: {
        audio: Howl;
    }[];
    SoldierHit: {
        audio: Howl;
    }[];
    SoldierDeath: {
        audio: Howl;
    }[];
    FemaleDeath: {
        audio: Howl;
    }[];
    SoldierScream: {
        audio: Howl;
    }[];
    FemaleScream: {
        audio: Howl;
    }[];
    ZombieScream: {
        audio: Howl;
    }[];
    ZombieWaveStart: {
        audio: Howl;
    };
    ZombieWaveCountdown: {
        audio: Howl;
    };
    ZombieWaveAmbient: {
        audio: Howl;
    };
    RainAmbient: {
        audio: Howl;
    };
    Strike: {
        audio: Howl;
    };
    Victory: {
        audio: Howl;
    };
    Match: {
        audio: Howl;
    };
    ButtonHover: {
        audio: Howl;
    };
    SubmenuHover: {
        audio: Howl;
    };
    ButtonClick: {
        audio: Howl;
    };
    SMGFire: {
        audio: Howl;
    };
    MAC10Fire: {
        audio: Howl;
    };
    ShotgunFire: {
        audio: Howl;
    };
    ShotgunPump: {
        audio: Howl;
    };
    SawedOffFire: {
        audio: Howl;
    };
    GrappleFire: {
        audio: Howl;
    };
    GrappleAttach: {
        audio: Howl;
    };
    GrappleRelease: {
        audio: Howl;
    };
    GrappleReel: {
        audio: Howl;
    };
    BarrettFire: {
        audio: Howl;
    };
    BarrettBolt: {
        audio: Howl;
    };
    DragunovFire: {
        audio: Howl;
    };
    RifleFire: {
        audio: Howl;
    };
    AK47Fire: {
        audio: Howl;
    };
    BowFire: {
        audio: Howl;
    };
    CarbineFire: {
        audio: Howl;
    };
    ShockrifleFire: {
        audio: Howl;
    };
    ShockrifleRemove: {
        audio: Howl;
    };
    RLRocketFire: {
        audio: Howl;
    };
    AnnihilatorLaunch: {
        audio: Howl;
    };
    AnnihilatorFlight: {
        audio: Howl;
        range: number;
    };
    SludgerFire: {
        audio: Howl;
    };
    SludgerCharge: {
        audio: Howl;
        single: boolean;
        sub_start: number;
        sub_end: number;
    };
    SludgeSplat: {
        audio: Howl;
    }[];
    SludgeImpact: {
        audio: Howl;
    };
    SludgePop: {
        audio: Howl;
    };
    FlakstormFire: {
        audio: Howl;
    };
    FlakstormBurst: {
        audio: Howl;
    }[];
    FlakstormReload: {
        audio: Howl;
    };
    DeagleFire: {
        audio: Howl;
    };
    UziFire: {
        audio: Howl;
    };
    M60Fire: {
        audio: Howl;
    };
    FlamethrowerFire: {
        audio: Howl;
        single: boolean;
        sub_start: number;
        sub_end: number;
    };
    Boomerang: {
        audio: Howl;
        single: boolean;
        sub_start: number;
        sub_end: number;
    };
    BoomerangImpact: {
        audio: Howl;
    };
    BoomerangSlice: {
        audio: Howl;
    };
    EnergyJetFeet: {
        audio: Howl;
        single: boolean;
        sub_start: number;
        sub_end: number;
    };
    ArrowImpact: {
        audio: Howl;
    }[];
    RLImpact: {
        audio: Howl;
    }[];
    X75Fire: {
        audio: Howl;
    };
    X75Impact: {
        audio: Howl;
    }[];
    Walk: {
        audio: Howl;
    };
    Flip: {
        audio: Howl;
    };
    Tap: {
        audio: Howl;
        delta: number;
    };
    ChainsawNeutral: {
        audio: Howl;
    };
    ChainsawEngaged: {
        audio: Howl;
        single: boolean;
        sub_start: number;
        sub_end: number;
    };
    MinigunEngaged: {
        audio: Howl;
        single: boolean;
        sub_start: number;
        sub_end: number;
        immediate: boolean;
    };
    Fly: {
        audio: Howl;
        single: boolean;
        sub_start: number;
        sub_end: number;
    };
    ExplosionCluster: {
        audio: Howl;
    }[];
    ExplosionNade: {
        audio: Howl;
    }[];
    ExplosionNadeLauncher: {
        audio: Howl;
    }[];
    ShurikenDrop: {
        audio: Howl;
        delta: number;
        single: boolean;
    };
    LawLaunch: {
        audio: Howl;
    };
    NadeLauncher: {
        audio: Howl;
    };
    Reload: {
        audio: Howl;
    };
    AmmoPickup: {
        audio: Howl;
    }[];
    RicochetTiny: {
        audio: Howl;
    };
    Thud: {
        audio: Howl;
        delta: number;
    }[];
    LightThud: {
        audio: Howl;
        delta: number;
    };
    HeavyThud: {
        audio: Howl;
        delta: number;
    };
    LaserGunShot1: {
        audio: Howl;
    };
    LaserGunImpact: {
        audio: Howl;
    }[];
    LaserImpact1: {
        audio: Howl;
    };
    PulseGunShot: {
        audio: Howl;
    };
    BotZap: {
        audio: Howl;
    };
    BotDeath: {
        audio: Howl;
    };
    PaintballFire: {
        audio: Howl;
    };
    PaintballSplash: {
        audio: Howl;
    };
    LineGunBeam: {
        audio: Howl;
        single: boolean;
        sub_end: number;
    };
    LineGunSuction: {
        audio: Howl;
        single: boolean;
        sub_end: number;
    };
    LineGunImpact: {
        audio: Howl;
    };
    LineGunDespawn: {
        audio: Howl;
    };
    LinkGunEngaged: {
        audio: Howl;
        single: boolean;
        sub_start: number;
        sub_end: number;
    };
    PulseGunImpact: {
        audio: Howl;
    };
    Rico: {
        audio: Howl;
    }[];
    BodyImpact: {
        audio: Howl;
    }[];
    HeavyBodyImpact: {
        audio: Howl;
        delta: number;
        contactVolumeScale: number;
        contactMaximumVolume: number;
    }[];
    Throw: {
        audio: Howl;
    }[];
    WaterSplash: {
        audio: Howl;
    }[];
    SnowballImpact: {
        audio: Howl;
    }[];
    GoldPickup: {
        audio: Howl;
    }[];
    GoldDrop: {
        audio: Howl;
    };
    Objective: {
        audio: Howl;
    };
    GrabObjective: {
        audio: Howl;
    };
    FlagStolen: {
        audio: Howl;
    };
    FlagSecured: {
        audio: Howl;
    };
    Powerup: {
        audio: Howl;
    };
    Teleport: {
        audio: Howl;
    };
    Spawn: {
        audio: Howl;
    };
    Jump: {
        audio: Howl;
    };
    ItemSpawn: {
        audio: Howl;
    };
    BallBounce: {
        audio: Howl;
    };
};
declare function InitializeAudioEffects(a?: boolean): void;
declare class App extends PIXI.Container {
    analyticsService: Analytics;
    analytics: AnalyticsTracker;
    credential: Credential;
    servers: any[];
    status: {};
    stage: any;
    pixi: boolean | PIXI.Application<PIXI.Renderer> | null;
    settings: {};
    testMode: boolean;
    gameplayStopped: boolean;
    threadUpdate: boolean;
    hasResized: boolean;
    resizeOnLoad: boolean;
    matchStarted: boolean;
    pvpClient: PVPClient;
    gameClient: Client;
    authenticated: boolean;
    user: any;
    replay: ReplaySession | null;
    game: any;
    shutdownNotice: ShutdownNotice;
    switchingGame: boolean;
    background: MenuBackground | null;
    adLoaderBackground: PIXI.Sprite | null;
    onConnectRetryMode: any;
    gameOutputListener: ((a: any) => void) | null;
    gameBinInputListener: ((c: any) => any) | null;
    gameInputListener: ((c: any) => any) | null;
    onMouseDownListener: (a: any) => void;
    onMouseMoveListener: (a: any) => void;
    onMouseUpListener: (a: any) => void;
    onRightDownListener: (a: any) => void;
    onRightUpListener: (a: any) => void;
    onCanvasPointerDownCaptureListener: (a: any) => void;
    activePointerTargets: Map<any, any>;
    inCommercialBreak: boolean;
    startTime: number;
    autoJoinGame: {
        name: any;
        password: any;
        spec: boolean;
    } | null;
    autoJoinOnCreate: boolean;
    pendingTestCreation: {
        mode: any;
        map: any;
        signature: any;
        testId: string;
    } | null;
    pendingTestJoin: boolean;
    lastUpdateTime: any;
    checkInterval: number | null;
    hasLoaded: boolean;
    redrawTimeout: number | null;
    adFaderInterval: number | null;
    adLoaderTimeout: number | null;
    stepCount: number;
    stepCallback: (a: any) => void;
    totalFrameTime: any[];
    logicFrameTime: any[];
    renderFrameTime: any[];
    clientPerformance: ClientPerformanceTracker;
    lastServerReload: number;
    lastBannerReload: number;
    adElement: HTMLElement | null;
    audioLoaded: any;
    view: any;
    backgroundFramePending: boolean | undefined;
    interpreter: Interpreter | undefined;
    matchAssetRequest: {
        onCancel?: undefined;
    } | {
        onCancel?: undefined;
    } | {
        onCancel: null;
    } | {
        onCancel: any;
    } | null | undefined;
    cursor: PIXI.Cursor | (string & {}) | undefined;
    continueButton: PIXI.Graphics | undefined;
    continueButtonText: PIXI.Text | undefined;
    youtubeLogo: PIXI.Sprite | undefined;
    twitterLogo: PIXI.Sprite | undefined;
    redditLogo: PIXI.Sprite | undefined;
    menu: Menu | null | undefined;
    networkBanned: boolean | undefined;
    replayBar: any;
    adPlaying: boolean | undefined;
    constructor();
    load(): Promise<void>;
    proceed(): Promise<void>;
    fetchGuestCredential(a: any): Promise<any>;
    start(): Promise<void>;
    showMenu(a?: boolean): void;
    onStarted(): Promise<void>;
    setFocus(a: any): void;
    onConnect(): void;
    onDisconnect(): Promise<void>;
    onStep(a: any): void;
    shouldRenderFrame(): boolean;
    hasPendingUIChanges(a: any): boolean;
    onStepDev(a: any): void;
    onRequestChooseServer /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<void>;
    onLayerJoinServer(a: any): void;
    applyServerSettings(a: any): Promise<void>;
    onLayerCreateServer(a: any): void;
    onLayerRenameCompleted(): void;
    onRegisterFailed(): void;
    onClientDisconnectForImmediateReconnect(): void;
    onRequestJoinGameMode(a: any): Promise<void>;
    prepareMatchAssets(a?: {}): Promise<boolean>;
    requestServerList(): Promise<void>;
    updateBan(a: any): void;
    renewRefusedCredential(): Promise<any>;
    requestJoinGame(a: any): void;
    requestJoinGameMode(a: any): void;
    requestLeaveGame(a: any): void;
    onSessionData(a: any): void;
    onClientAuth(a: any): void;
    onServerFull(a: any): void;
    onConnectionError(): void;
    onInfo(a: any): void;
    onPVPMatch(a: any): void;
    onPVPConnect(a: any): void;
    onPVPDisconnect(a: any): void;
    onPVPConnectionError(): void;
    onJoinResp(a: any): void;
    onLeaveResp(a: any): void;
    watchReplay(a: any, b?: any): Promise<void>;
    stepReplay(a: any): void;
    reportReplayError(a: any): void;
    leaveReplay(a?: boolean): any;
    removeGame(): void;
    leaveGame(): Promise<any>;
    onGameData(a: any): void;
    initGameMode(a: any): void;
    enterGameScene(): void;
    onCmdConnect(): void;
    onCmdDisconnect(): void;
    onCmdUnlink(): void;
    onCmdInvalid(a: any): void;
    onDisplayAdButton(): void;
    drawContinuePrompt(): void;
    layoutContinuePrompt(): void;
    setContinuePromptHover(a: any): void;
    dismissContinuePrompt(): boolean;
    onTriggerVideoAd(): void;
    drawBackground(): void;
    onResize(a?: boolean): void;
    onLayerDisconnect(): void;
    onLayerShowSettings(): void;
    onLayerHideSettings(): void;
    onEscapeMenuAccess(): void;
    onRewardsClaimed(): void;
    onLayerMute(a: any): void;
    startMenuAmbient(): void;
    stopMenuAmbient(): void;
    onLayerDisplayHelp(): void;
    onLayerHideMenu(): void;
    onLayerShowMenu(): void;
    onLayerJoinGame(a: any, b: any, c: any, d?: boolean, e?: boolean): Promise<void>;
    onLayerSwitchGame /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<void>;
    onTournamentTransition /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): Promise<void>;
    onGuestNameChange /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<void>;
    onLayerUpdateCredential /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<void>;
    applyCredential /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<void>;
    adStarted(): void;
    adFinished(): void;
    adError(): void;
    muteIfRequired(a: any): void;
    onMouseDown(a: any): void;
    cancelPointer(a: any, b?: any): void;
    releaseMousePointer(a: any): void;
    onExtraMouseButton /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onCanvasPointerDownCapture(a: any): void;
    onMouseMove(a: any): void;
    onMouseUp(a: any): void;
    onRightDown(a: any): void;
    onRightUp(a: any): void;

    static Credential: Credential;
    static CombinedTextures: Record<string, any>;
    static Analytics: any;
    static AnalyticsPanels: AnalyticsPanels;
    static Console: CommandConsole;
    static Cursor: any;
    static EquipmentTextures: any;
    static FieldWeaponTextures: any;
    static FieldWeaponTexturesLoaded: boolean;
    static Layer: Layer;
    static MatchTextures: any;
    static PlayerClothTextures: any;
    static PlayerTextures: any;
    static PreloaderProgress: any;
    static Stats: Stats;
    static TouchEditor: TouchEditor;
    static TournamentActive: boolean;
    static TournamentMigrating: boolean;
    static WeaponPreviewFiles: Map<any, any>;}
declare namespace App {
    var UpdatePreloader: (a: any) => void;
    var GuardAudioContextResume: () => void;
    var ShowPreloaderError: (a: any) => void;
    var RemovePreloader: () => void;
    var RegisterRepeatingTextures: (a: any) => void;
    var SupplementalTextureFiles: {
        reward_chest: string;
        green_sapphire: string;
        fists: string;
        handgrenade_thrown: string;
        deagle_single: string;
        bow5: string;
        ak47_no_clip: string;
        ak47_clip: string;
        barrett_clip: string;
        dragunov: string;
        dragunov_no_clip: string;
        dragunov_clip: string;
        m79cartridge: string;
        sawedoff: string;
        sawedoff_shell: string;
        grapplegun: string;
        grapplegun_empty: string;
        grapple_hook: string;
        uzi_clip: string;
        mac10_clip: string;
        flakstorm: string;
        flakstorm_no_clip: string;
        flakstorm_clip: string;
        annihilator_launcher: string;
        annihilator_missile: string;
        flakshell: string;
        sludger: string;
        sludger_glow: string;
        sludgeglob: string;
        sludgepuddle: string;
        flakcartridge: string;
        paint_splashes: string;
        pb_alpha: string;
        pb_bravo: string;
        energy_shell_jetpack: string;
    };
    var SupplementalTextures: {};
    var PendingSupplementalTextures: Map<any, any>;
    var RequestSupplementalTexture: (a: any) => any;
    var LoadSupplementalTextures: (a?: string[]) => Promise<void>;
    var LoadSpriteTexture: (a: any, b?: any) => void;
    var LoadFieldWeaponTextures: () => any;
    var LoadEquipmentTextures: () => any;
    var LoadMatchTextures: () => any;
    var GetWeaponPreviewFiles: (a: any) => any;
    var HasWeaponPreviewArt: (a: any) => any;
    var RequestWeaponPreview: (a: any, b?: any) => Promise<any> | undefined;
    var RegisterPlayerSheet: (a: any, b?: any) => void;
    var PlayerTextureFile: (a: any) => any;
    var RequestPlayerTexture: (a: any) => any;
    var PlayerTextureId: (a: any, b?: any) => string | undefined;
    var LoadPlayerAppearance: (a: any) => Promise<boolean> | undefined;
    var LoadEditorTextures: () => Promise<void>;
    var LoadFonts: () => Promise<void>;
    var PokiSDK: any;
    var WhiteLabel_NONE: string;
    var WhiteLabel_CG: string;
    var WhiteLabel_POKI: string;
    var WhiteLabel_POKI_MAIN: string;
    var WhiteLabel_AIP: string;
    export { whitelabel as Domain };
    export var WhiteLabel: string;
    export var PokiSDK: any;
    export var WhiteLabel: string;
    export var PokiSDK: any;
    export { aiptag as AIP };
    export var WhiteLabel: string;
    export var IsMobile: boolean;
    export var TouchActive: boolean;
    export var CMD_CONNECT: string;
    export var CMD_DISCONNECT: string;
    export var CMD_UNLINK: string;
    export var CheckIntervalRate: number;
    export var ServerPreference: string;
    export var RegionPreference: string;
    export var ModePreference: string;
    export var Renderer: any;
    export var Stage: any;
    export var WINTER_THEME: boolean;
    export var ClientVersion: string;
    export var MinVersion: string;
    export var HasFocus: boolean;
    export var Scale: number;
    export var StartTime: number;
    export var Time: number;
    export var FrameTime: number;
    export var RealFrameTime: number;
    export var MAX_FRAME_DELTA_MS: number;
    export var GetFrameDelta: (a: any, b?: any) => number;
    export var LastRewardCheck: number;
    export var HadRewards: boolean;
    export var ShowRewardedAd: boolean;
    export var AdblockDetected: boolean;
    export var ShowRewardedShopAd: boolean;
    export var WindowResized: boolean;
    export var HelpDisplayed: boolean;
    export var DisplayMatchResultID: number;
    export var ReferenceWidth: number;
    export var ReferenceHeight: number;
    export var SkillIconTextureScale: number;
    export var RankIconTextureScale: number;
    export var DevicePixelRatio: number;
    export var ClientWidth: number;
    export var ClientHeight: number;
    export var ConnectedServer: any;
    export var Servers: any[];
    export var SelectedServer: any;
    export var SelectedMode: any;
    export var TransformedMouseX: number;
    export var TransformedMouseY: number;
    export var GameClient: {};
    export var CurrentGame: Game;
    export var _g: {};
    export { _g as PVPClient };
    export var AssetTree: {};
    export var Assets: {};
    export var UIVisible: boolean;
    export var FieldHasFocus: boolean;
    export var Autogen: boolean;
    export var FirstRun: boolean;
    export var DisplayFrameTime: boolean;
    export var DisplayAdblockMessage: boolean;
    export var SetCredential: (a: any) => void;
    export var ReplaceSession: (a: any) => void;
    export var GetCredential: () => {};
    export var GetSignedCredential: () => {};
    export var GenerateGuestName: (a: any) => any;
    export var _j: {
        HAIR: never[];
        TORSO: never[];
        ORB: never[];
        FACE: never[];
        BELT: never[];
        ARMLEFTLOWER: never[];
        ARMLEFTUPPER: never[];
        ARMRIGHTLOWER: never[];
        ARMRIGHTUPPER: never[];
        LEGLEFTLOWER: never[];
        LEGLEFTUPPER: never[];
        LEGRIGHTLOWER: never[];
        LEGRIGHTUPPER: never[];
        EXTRA: never[];
    };
    export { _j as Customization };
    export var TimeToColourMap: number[];
    export var ContinentMap: {
        Europe: string;
        America: string;
        Asia: string;
        Africa: string;
    };
    export var GetNearestGeoServer: (a: any) => any;
    export var CONTINUE_PROMPT_MAX_WIDTH: number;
    export var CONTINUE_PROMPT_HEIGHT: number;
    export var RESOURCE_FOLDER: string;
    export var RuntimeAtlasFile: (a: any) => string;
    export var RESOURCES: {
        combined: {
            id: string;
            file: string;
        }[];
        player: {
            id: string;
            file: string;
        }[];
    };
    export var DeferredPlayerSheets: Map<string, string>;
    export var PendingPlayerTextureFiles: Map<any, any>;
    export var LoadedPlayerTextureFiles: Set<any>;
    export var PlayerTexturePrefixes: Map<any, any>;
    export var LoosePlayerTextures: Map<any, any>;
    export var DefaultCredential: Credential;
    export var DefaultServers: any;
}
declare let whitelabel: string | boolean;
declare class AudioManager {
    muted: boolean;
    parent: any;
    queue: any[];
    paintBeams: Map<any, any>;
    flightSounds: Map<any, any>;
    reloadSounds: Map<any, any>;
    voiceState: any;
    currentZombieWaveState: any;
    lastZombieCountdown: any;
    lastZombieWave: any;
    zombieWaveAmbientRequested: boolean;
    currentEnvironment: any;
    approachingZombies: any[];
    zombieApproachTargets: any[];
    zombieApproachPollRemainingMs: number;
    zombieApproachVoiceRemainingMs: number;
    onAgentStateChangeListener: (a: any) => void;
    onAddedListener: (a: any) => void;
    onContactListener: (a: any) => void;
    onRemovedListener: (a: any) => void;
    onProjectileBurstListener: (a: any) => void;
    onCreateEffectListener: (a: any) => void;
    onUpdateEnvironmentListener: (a: any) => void;
    onZombieWaveListener: (a: any) => void;
    onPaintImpactListener: (a: any) => void;
    constructor(a: any);
    update(a: any): void;
    clear(): void;
    mute(): void;
    unmute(): void;
    onAgentStateChange(a: any): void;
    getVoiceState(a: any): any;
    playVoiceVariation /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    getNextZombieApproachVoiceDelay(): number;
    getApproachingZombies(): any[];
    updateZombieApproachVoices(a: any): void;
    onAgentHealth /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onAgentAlive /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static HasFemaleVoice(a: any): boolean;
    onUpdateEnvironment(a: any): void;
    onZombieWave(a: any): void;
    isAmbientSoundEnabled(): boolean;
    stopAmbientAudio(): void;
    onAdded(a: any): void;
    onCreateEffect(a: any): void;
    onInitUseFX /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onStopUseFX /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onUseFX(a: any, b: any, c?: any): void;
    onRemoved(a: any): void;
    onProjectileBurst(a: any): void;
    playRemovalAudio /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateFlightSounds(): void;
    stopFlightSounds(): void;
    stopFlightSound(a: any): void;
    onPaintImpact(a: any): void;
    updatePaintBeamAudio /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    stopPaintBeamAudio(a?: any): void;
    onContact(a: any): void;
    hasInterruptibleReloadSound(a: any): boolean;
    stopReloadSound(a: any): void;
    onReload /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace AudioManager {
    var Cam: any;
    var ZOMBIE_HIT_COOLDOWN_MS: number;
    var SOLDIER_HIT_COOLDOWN_MS: number;
    var ZOMBIE_APPROACH_VOICE_MIN_INTERVAL_MS: number;
    var ZOMBIE_APPROACH_VOICE_MAX_INTERVAL_MS: number;
    var ZOMBIE_APPROACH_POLL_INTERVAL_MS: number;
    var ZOMBIE_APPROACH_MIN_SPEED: number;
    var ZOMBIE_APPROACH_ALIGNMENT: number;
    var ZOMBIE_APPROACH_ALIGNMENT_SQUARED: number;
    var MAX_CONCURRENT_PER_SOUND: number;
    var ActiveSoundIds: WeakMap<WeakKey, any>;
    var SingleEffectIds: WeakMap<WeakKey, any>;
    var CamDistance: (a: any) => number;
    var Stereo: (a: any) => any;
    var PlayAudio: (a: any) => any;
    var PlayEffect: (a: any, b?: any, c?: any) => any;
    var StopEffect: (a: any, b?: any) => void;
}
declare var background: {};
declare class Background extends PIXI.Container {
    interactiveChildren: boolean;
    interactive: boolean;
    eventMode: string;
    lastY: number;
    lastX: number;
    baseCenterY: number;
    baseCenterX: number;
    verticalOffset: number;
    chunkWidth: number;
    texturePadding: number;
    loopChunkCount: number;
    loopWidth: number;
    textureResolution: number;
    maxCacheBytes: number;
    cacheBytes: number;
    bakeResolutionScale: number;
    pendingChunks: any[];
    prewarmWaiters: any[];
    generationFailed: boolean;
    type: any;
    profile: any;
    gradientUpColor: number;
    gradientDownColor: number;
    seed: number;
    layerContainers: any[];
    chunkCaches: any[];
    fallbackChunks: any[];
    bottomFill: any;
    contextCanvas: any;
    onContextRestored: () => void;
    mountains: number | undefined;
    amplitude: number | undefined;
    stepWidth: number | undefined;
    stepHeight: number | undefined;
    varyX: number | undefined;
    varyY: number | undefined;
    lastWidth: number | undefined;
    lastHeight: number | undefined;
    lastOpaque: boolean | undefined;
    constructor(a?: number, b?: number, c?: number, d?: number, e?: number, f?: number);
    setup(a?: number, b?: number, c?: number, d?: number, e?: number, f?: number): void;
    center /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(a: any): void;
    draw /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    clear(): void;
    destroy(a: any): void;
    destroyChunkCaches(): void;
    destroyChunk(a: any): void;
    applyParallaxTransforms /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    clipHiddenLayers(): void;
    updateBottomFill(): void;
    updateVisibleChunks(a?: boolean): void;
    getBaseResolution(a: any): number;
    getChunkResolution(a: any): number;
    estimateChunkBytes /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    getTexturePadding(a: any): number;
    syncLayerChunks(a: any): void;
    attachChunk /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    createFallback /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    prewarm(a?: any): Promise<any>;
    finishPrewarm(a: any): void;
    requestGeneration(): void;
    generateNextChunk(): void;
    createChunk(a: any, b: any, c: any, d?: number): {
        chunkIndex: any;
        trimTop: any;
        texture: number;
        croppedTexture: PIXI.ContainerChild;
        sprite: number;
        repeatSprite: number;
        resolution: number;
        bytes: number;
    };
    sampleSilhouette /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    wrap /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    terrainNoise /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): number;
    getHeightAt /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    smoothPoints(a: any, b?: number): any;
    addShadowBand /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    addFillShape /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    addHighlightBand /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    addRidgeCap /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    addDetailBand /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    createBandGraphic(a: any, b: any, c: any, d: any, e?: boolean): PIXI.Mesh<any, PIXI.TextureShader>;
    createAmbientBands /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): PIXI.Mesh<any, PIXI.TextureShader>[];
    createProfile /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        default: {
            renderHeight: number;
            layers: {
                landform: any;
                parallax: any;
                baseY: any;
                height: any;
                featureWidth: any;
                sampleStep: any;
                ridged: any;
                seedOffset: any;
                fillColor: any;
                alpha: any;
                shadowColor: any;
                shadowAlpha: any;
                shadowDepth: any;
                highlightColor: any;
                highlightAlpha: any;
                highlightDepth: any;
                ambientColor: any;
                ambientAlpha: any;
                ambientBandCount: any;
                ambientTop: any;
                ambientHeight: any;
                ambientSpacing: any;
                detailBands: any;
                renderHeight: any;
                primaryWeight: any;
                ridgeWeight: any;
                detailWeight: any;
                smoothSubdivisions: any;
                maxSlopeDelta: any;
                ridgeCapColor: any;
                ridgeCapAlpha: any;
                ridgeCapThickness: any;
            }[];
        };
        stars: {
            renderHeight: number;
            layers: {
                landform: any;
                parallax: any;
                baseY: any;
                height: any;
                featureWidth: any;
                sampleStep: any;
                ridged: any;
                seedOffset: any;
                fillColor: any;
                alpha: any;
                shadowColor: any;
                shadowAlpha: any;
                shadowDepth: any;
                highlightColor: any;
                highlightAlpha: any;
                highlightDepth: any;
                ambientColor: any;
                ambientAlpha: any;
                ambientBandCount: any;
                ambientTop: any;
                ambientHeight: any;
                ambientSpacing: any;
                detailBands: any;
                renderHeight: any;
                primaryWeight: any;
                ridgeWeight: any;
                detailWeight: any;
                smoothSubdivisions: any;
                maxSlopeDelta: any;
                ridgeCapColor: any;
                ridgeCapAlpha: any;
                ridgeCapThickness: any;
            }[];
        };
        dust: {
            renderHeight: number;
            layers: {
                landform: any;
                parallax: any;
                baseY: any;
                height: any;
                featureWidth: any;
                sampleStep: any;
                ridged: any;
                seedOffset: any;
                fillColor: any;
                alpha: any;
                shadowColor: any;
                shadowAlpha: any;
                shadowDepth: any;
                highlightColor: any;
                highlightAlpha: any;
                highlightDepth: any;
                ambientColor: any;
                ambientAlpha: any;
                ambientBandCount: any;
                ambientTop: any;
                ambientHeight: any;
                ambientSpacing: any;
                detailBands: any;
                renderHeight: any;
                primaryWeight: any;
                ridgeWeight: any;
                detailWeight: any;
                smoothSubdivisions: any;
                maxSlopeDelta: any;
                ridgeCapColor: any;
                ridgeCapAlpha: any;
                ridgeCapThickness: any;
            }[];
        };
    };
    applyGradientPalette /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    createLayerDefinition(a: any): {
        landform: any;
        parallax: any;
        baseY: any;
        height: any;
        featureWidth: any;
        sampleStep: any;
        ridged: any;
        seedOffset: any;
        fillColor: any;
        alpha: any;
        shadowColor: any;
        shadowAlpha: any;
        shadowDepth: any;
        highlightColor: any;
        highlightAlpha: any;
        highlightDepth: any;
        ambientColor: any;
        ambientAlpha: any;
        ambientBandCount: any;
        ambientTop: any;
        ambientHeight: any;
        ambientSpacing: any;
        detailBands: any;
        renderHeight: any;
        primaryWeight: any;
        ridgeWeight: any;
        detailWeight: any;
        smoothSubdivisions: any;
        maxSlopeDelta: any;
        ridgeCapColor: any;
        ridgeCapAlpha: any;
        ridgeCapThickness: any;
    };
    getViewportWidth(): number;
    computeSeed /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
    createChunkRng /** @param {any} a @param {any} [b] */(a: any, b?: any): () => number;
    createIndexedRng /** @param {any} a @param {any} [b] */(a: any, b?: any): () => number;
    fractalNoise /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): number;
    valueNoise /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    hash /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
}
declare namespace Background {
    var PendingBackgrounds: Set<any>;
    var GenerationFrame: any;
    var CLIP_STEP: number;
    var GenerationBudgetMs: number;
    var MaxGenerationsPerFrame: number;
    var GenerateFrame: () => void;
    var ChangeBrightness: (a: any, b?: any) => number;
    var LerpColor: (a: any, b?: any, c?: any) => number;
}
declare class Camera {
    y: number;
    x: number;
    target: any;
    shaking: number;
    scale: number;
    tracking: boolean;
    lastY: number;
    lastX: number;
    count: number;
    minDelta: number;
    constructor();
    position /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    move /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    shake(a: any, b?: number): void;
    jerk /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    hasChanged(): boolean;
}
declare var gradient: {};
declare class Gradient extends PIXI.Graphics {
    w: any;
    h: any;
    c1: string;
    c2: string;
    drawTimeout: number | null;
    constructor(a: any, b?: any);
    resize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    colors /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    draw(): void;
    offset(a: any): void;
    generateGradient(): PIXI.FillGradient;
}
declare var renderstats: {};
declare class RenderStats extends PIXI.Container {
    stats: PIXI.Text;
    constructor();
    setStats(a: any): void;
}
declare var paintballprefabs: {};
declare function PaintBalloon(a: any): void;
declare function Paintball(a: any): void;
declare function PaintLine(a: any): void;
declare function PaintballGunPrefab(a: any): void;
declare function LineGunPrefab(a: any): void;
declare var gameobject: {};
declare class GameObject {
    id: any;
    type: any;
    p: any;
    g: any;
    audio: any;
    contact: any;
    visual: any;
    presentationSmoothing: any;
    presentedPosition: {
        x: any;
        y: any;
    };
    _physicsPresentationFinalizeTick: any;
    matchFrozen: any;
    carrier: any;
    _physicsPresentationListed: any;
    _physicsPresentationTick: any;
    _physicsPresentationInitialized: any;
    _physicsPresentationFinalized: any;
    electricBaseTint: any;
    explosionBaseTint: any;
    thermalExtinguished: any;
    goreTerrainBounces: any;
    _burnScorchOriginalTint: any;
    burnBaseTint: any;
    localPredictionOwner: any;
    emitter: any;
    paintSmudge: any;
    predictionHandoff: any;
    predictedBurst: any;
    remoteFlight: any;
    pendingMuzzleAlignment: any;
    launchPath: any;
    previousProjectileId: any;
    remotePresentationPose: any;
    remoteProjectionBlend: any;
    spawnVisualOffset: any;
    remoteHitTimeline: any;
    remoteAnimationPose: any;
    remoteAuthoritativePose: any;
    remoteHitY: any;
    remoteHitTeleported: any;
    remoteHitPose: any;
    remoteRig: any;
    bounds: any;
    _physicsBody: any;
    remoteLimbIndex: any;
    remoteHitX: any;
    presentationCorrection: any;
    networkId: any;
    sensitivity: any;
    attached: any;
    presentationSourceDeltaMs: any;
    presentationOwner: any;
    presentationCulled: any;
    _physicsCurrentX: number | undefined;
    _physicsCurrentY: number | undefined;
    _physicsCurrentR: number | undefined;
    _physicsPreviousX: number | undefined;
    _physicsPreviousY: number | undefined;
    _physicsPreviousR: number | undefined;
    constructor(a: any);
    declareLateFields(): void;
    update(a: any): any;
    static applySpawnVisualOffset /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
    enablePresentationSmoothing(a?: {}): this;
    setPresentationSmoothingEnabled(a: any): void;
    resetPresentationSmoothing(): void;
    updatePresentationSmoothing(): {
        x: any;
        y: any;
    };
    setPresentedPosition /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        x: any;
        y: any;
    };
    getPresentedPosition(): any;
    getPresentedPositionObject(): any;
    getPresentedX(): any;
    getPresentedY(): any;
    static capOffset(a: any): void;
    static getNow(): number;
    static finiteOrZero(a: any): any;
    static isFiniteNumber(a: any): boolean;
    static clamp /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
}
declare var ghost: {};
declare class Ghost {
    id: any;
    prefab: number;
    p: {
        contact: any[];
        prefab: number;
        type: number;
        isBot: boolean;
        id: any;
        fixedRotation: boolean;
        sleepingAllowed: boolean;
        wd: number;
        bu: number;
        gs: number;
        bullet: boolean;
        sh: {
            t: number;
            v: {
                x: number;
                y: number;
            }[];
            c: number;
            fr: number;
            re: number;
            s: boolean;
            d: number;
        }[];
        x: any;
        y: any;
        vx: any;
        vy: any;
        gi: number;
    };
    g: {
        type: number;
        scale: {
            x: number;
            y: number;
        };
        offset: {
            x: number;
            y: number;
        };
        emitters: any[];
        onImpact: never[];
        onRemove: any[];
        onDamage: any[];
    };
    audio: {
        onRemove: {
            audio: Howl;
        }[];
    };
    constructor(a: any);
}
declare namespace Ghost {
    export var Shapes: {
        t: number;
        v: {
            x: number;
            y: number;
        }[];
        c: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _k: {
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _k as Audio };
}
declare var physicsmath: {};
declare class PhysicsVector {
    x: number;
    y: number;
    constructor(a?: number, b?: number);
    Set /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    SetV(a: any): void;
    SetZero(): void;
    Copy(): PhysicsVector;
    Multiply(a: any): void;
}
declare class PhysicsBounds {
    lowerBound: PhysicsVector;
    upperBound: PhysicsVector;
    constructor(a?: number, b?: number, c?: number, d?: number);
    Contains(a: any): boolean;
    TestOverlap(a: any): boolean;
    Combine /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare class PhysicsRotation {
    col1: PhysicsVector;
    col2: PhysicsVector;
    constructor();
    Set(a: any, b?: number, c?: number): void;
}
declare class PhysicsTransform {
    position: PhysicsVector;
    R: PhysicsRotation;
    constructor();
}
declare const PhysicsMath: {
    Vec2: typeof PhysicsVector;
    Bounds: typeof PhysicsBounds;
    Transform: typeof PhysicsTransform;
    linearSlop: number;
    maxTranslation: number;
    maxRotation: number;
    linearSleepTolerance: number;
    angularSleepTolerance: number;
    worldPoints(): {
        m_normal: PhysicsVector;
        m_points: PhysicsVector[];
    };
};
declare var quadmesh: {};
declare class QuadMesh extends PIXI.Mesh {
    constructor(a: any);
}
declare namespace QuadMesh {
    var Geometry: PIXI.Geometry;
    var VertexSource: string;
    var FragmentSource: string;
    var GpuSource: string;
    var CreateShader: (a?: PIXI.Texture<PIXI.BufferImageSource>) => PIXI.Shader;
    var Program: PIXI.Shader;
}
declare var energydragon: {};
declare class EnergyDragon extends PIXI.Sprite {
    target: any;
    trail: any;
    theta: number;
    torsoloweremitter1: any;
    torsoloweremitter2: any;
    torsoloweremitter3: any;
    emitter: any[];
    constructor(a: any, b?: any, c?: any, d?: any);
    update(a: any): void;
}
declare namespace EnergyDragon {
    var Material: {};
    var ID: string;
}
declare var energyvacuum: {};
declare class EnergyVacuum extends PIXI.Sprite {
    target: any;
    trail: any;
    theta: number;
    index: number;
    torsoloweremitter1: any;
    torsoloweremitter2: any;
    emitter: any[];
    constructor(a: any, b?: any, c?: any, d?: any);
    update(a: any): void;
}
declare namespace EnergyVacuum {
    var Material: {};
    var ID: string;
}
declare var energyjetfeet: {};
declare class EnergyJetFeet extends PIXI.Sprite {
    target: any;
    trail: any;
    plume: any;
    leftlegemitter: any;
    rightlegemitter: any;
    emitter: any[];
    constructor(a: any, b?: any, c?: any, d?: any);
    update(a: any): void;
}
declare namespace EnergyJetFeet {
    var Material: {};
    var ID: string;
    var FOOT_OFFSET: number;
    var STAR_FREQUENCY: number;
}
declare var energyjetfeet2: {};
declare class EnergyJetFeet2 extends PIXI.Sprite {
    target: any;
    trail: any;
    leftlegemitter: any;
    rightlegemitter: any;
    emitter: any[];
    constructor(a: any, b?: any, c?: any, d?: any);
    update(a: any): void;
}
declare namespace EnergyJetFeet2 {
    var Material: {};
    var ID: string;
}
declare var energyjetfeet3: {};
declare class EnergyJetFeet3 extends PIXI.Sprite {
    target: any;
    trail: any;
    leftlegemitter: any;
    rightlegemitter: any;
    emitter: any[];
    constructor(a: any, b?: any, c?: any, d?: any);
    update(a: any): void;
}
declare namespace EnergyJetFeet3 {
    var Material: {};
    var ID: string;
}
declare var energyjetfeetrope: {};
declare class JetFeetFlameRope extends PIXI.Container {
    phase: number;
    initialized: boolean;
    nodes: any[];
    nodePool: {
        x: number;
        y: number;
        born: number;
    }[];
    lastEmissionRoot: {
        x: number;
        y: number;
    };
    lastEmissionTime: number | null;
    textureShift: number;
    flipBaseFlameX: boolean;
    points: any[];
    previousPoints: any[];
    coreWidths: any[];
    glowWidths: any[];
    baseFlame: PIXI.Sprite;
    glow: any;
    glowCap: PIXI.Graphics;
    core: any;
    coreCap: PIXI.Graphics;
    ropeTextureHeight: any;
    eventMode: string;
    fading: boolean | undefined;
    constructor(a: any, b: any, c?: number);
    createCap /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Graphics;
    createLayer /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    reset(): void;
    clearNodes(): void;
    prependNode /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    compactNodes(a: any): void;
    jumpedTo(a: any): boolean;
    update(a: any, b: any, c?: boolean): void;
    fade(): void;
    applyTextureShift(a: any): void;
    applyLayerTextureShift /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    updateFade(): boolean;
}
declare namespace JetFeetFlameRope {
    var POINT_COUNT: number;
    var FADE_STEP: number;
    var TEXTURE_SHIFT_STEP: number;
    var NODE_SPACING: number;
    var TELEPORT_DISTANCE: number;
    var EMISSION_INTERVAL: number;
    var NODE_LIFETIME: number;
    var BASE_FLAME_OFFSET: number;
    var CAP_SCALE: number;
    var CAP_OFFSET: number;
    var PREVIEW_TRAIL_LENGTH: number;
    var PREVIEW_PULSE_AMOUNT: number;
    var PREVIEW_PULSE_SPEED: number;
    var PREVIEW_POINT_COUNT: number;
}
declare class EnergyJetFeetRope extends PIXI.Container {
    target: any;
    submerged: boolean;
    active: boolean;
    fadingFlames: any[];
    leftFootState: {
        direction: {
            x: number;
            y: number;
        };
        root: {
            x: number;
            y: number;
        };
    };
    rightFootState: {
        direction: {
            x: number;
            y: number;
        };
        root: {
            x: number;
            y: number;
        };
    };
    emitter: any[];
    eventMode: string;
    leftFlame: any;
    rightFlame: any;
    keepAlive: boolean | undefined;
    constructor(a: any, b?: any, c?: any, d?: any);
    createFlames(): void;
    start(): void;
    stop(): void;
    clear(): void;
    getFootState /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    update(): void;
}
declare namespace EnergyJetFeetRope {
    var Material: {};
    var ID: string;
    var FOOT_OFFSET: number;
}
declare var energyjetpack: {};
declare class EnergyJetpack extends PIXI.Container {
    target: any;
    keepAlive: boolean;
    active: boolean;
    eventMode: string;
    emitter: any[];
    fireTextures: any[];
    glowTexture: any;
    free: any[];
    base: PIXI.ParticleContainer<PIXI.IParticle>;
    fire: PIXI.ParticleContainer<PIXI.IParticle>;
    particles: PIXI.IParticle[];
    groundGlow: any;
    cone: PIXI.Sprite;
    nozzleGlow: any;
    nozzles: {
        x: number;
        y: number;
        root: {
            x: number;
            y: number;
        };
        direction: {
            x: number;
            y: number;
        };
        previous: {
            x: number;
            y: number;
        };
        started: boolean;
        budget: number;
        smoke: any;
    }[];
    ground: {
        hit: boolean;
        x: number;
        y: number;
        nx: number;
        ny: number;
        fraction: number;
    };
    groundIntensity: number;
    lastTime: number | null;
    flicker: number;
    effectPosition: {
        x: number;
        y: number;
    };
    effectVelocity: {
        minX: number;
        rangeX: number;
        minY: number;
        rangeY: number;
    };
    effectOverrides: {
        [PP.VELOCITY_RANDOM]: {
            minX: number;
            rangeX: number;
            minY: number;
            rangeY: number;
        };
        _emitterPosition: {
            x: number;
            y: number;
        };
    };
    static CreatePack(): PIXI.Sprite;
    constructor(a: any);
    createLayer(): PIXI.ParticleContainer<PIXI.IParticle>;
    createGlow /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    setNozzleVisible(a: any): void;
    start(): void;
    stop(): void;
    clear(): void;
    clearParticles(): void;
    update(): void;
    findGround(a: any): void;
    emitFlames /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    spawnFlame /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    updateNozzle(a: any): void;
    updateGround /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateParticles(a: any): void;
    collideGround /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    emitSmoke(a: any): void;
    createSharedEffect /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
}
declare namespace EnergyJetpack {
    var ID: string;
    var MAX_PARTICLES: number;
    var EMISSION_RATE: number;
    var SPEED_MIN: number;
    var SPEED_RANGE: number;
    var SPREAD: number;
    var CARRIER: number;
    var DRAG: number;
    var GROUND_DRAG: number;
    var RESTITUTION: number;
    var MIN_SPILL: number;
    var LIFE: number;
    var SIZE_START: number;
    var SMOKE_CHANCE: number;
    var SPARK_RATE: number;
    var GROUND_RANGE: number;
    var GROUND_GLOW_WIDTH: number;
    var GROUND_GLOW_HEIGHT: number;
    var CONE_WIDTH: number;
    var CONE_LENGTH: number;
    var NOZZLE_GLOW: number;
    var MAX_STEP: number;
    var HEAT_TINTS: any[];
}
declare var energychaos: {};
declare class EnergyChaos extends PIXI.Sprite {
    target: any;
    trail: any;
    theta: number;
    index: number;
    torsoloweremitter1: any;
    torsoloweremitter2: any;
    emitter: any[];
    constructor(a: any, b?: any, c?: any, d?: any);
    update(a: any): void;
}
declare namespace EnergyChaos {
    var Material: {};
    var ID: string;
}
declare var energyshell: {};
declare class EnergyShell extends PIXI.Container {
    target: any;
    eventMode: string;
    startedAt: number;
    nextBolt: number;
    outerArc: any;
    innerArc: any;
    flickerArc: any;
    bolt: any;
    emitter: any[];
    constructor(a: any, b?: any, c?: any, d?: any);
    addLayer /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    start(): void;
    update(a: any): void;
    static vivid(a: any): number;
    static mix /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
}
declare namespace EnergyShell {
    var ID: string;
    var ARC_TEXTURES: {
        energy_shell_tint: string;
    };
}
declare var energy: {};
declare class Energy extends PIXI.Sprite {
    target: any;
    trail: any;
    emitter: any;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any);
    update(a: any): void;
}
declare namespace Energy {
    export var Material: {};
    var _l: {
        vacuum: typeof EnergyVacuum;
        dragon: typeof EnergyDragon;
        jetfeet: typeof EnergyJetFeet;
        jetfeet2: typeof EnergyJetFeet2;
        jetfeet3: typeof EnergyJetFeet3;
        jetfeetrope: typeof EnergyJetFeetRope;
        jetpack: typeof EnergyJetpack;
        chaos: typeof EnergyChaos;
        shell: typeof EnergyShell;
    };
    export { _l as Map };
    export var Shells: {
        energy_shell: typeof EnergyShell;
        energy_shell_tint: typeof EnergyShell;
    };
}
declare var energyzombiejet: {};
declare class EnergyZombieJet extends PIXI.Container {
    target: any;
    emitter: any[];
    constructor(a: any);
    update(): void;
}
declare var agent: {};
declare class Agent extends GameObject {
    visual: PIXI.Container<PIXI.ContainerChild>;
    animations: {
        _: boolean;
    };
    prevFacing: number;
    facing: number;
    shotReadyAt: any;
    ammoReloadType: any;
    ammoReloadExtra: number;
    ammoReloadDuration: number;
    ammoReloadStartedAt: number;
    health: number;
    alive: boolean;
    burning: boolean;
    name: any;
    team: number | null;
    level: any;
    skill: any;
    label: any;
    customization: any;
    killObject: any;
    pendingDeathImpact: {
        id: null;
        velocity: {
            x: number;
            y: number;
        };
    };
    itemGore: {};
    secondaryItemCustomTexture: string;
    primaryItemCustomTexture: string;
    energy: EnergyJetFeetRope | EnergyZombieJet | null;
    jetVisualActive: boolean;
    underwaterJetEmitters: any[] | null;
    underwaterJetEmittersActive: boolean;
    onJet: any;
    onRequestHideChatBubble: any;
    onRequestDisplayChatBubble: any;
    onRequestRemoveEmitter: any;
    onRequestCreateEmitter: any;
    onRequestTerrainRaycast: any;
    onRequestCreateEffect: any;
    onRequestCreateRope: any;
    extraRope: any;
    extra: any;
    bandana: any;
    face: any;
    stateChangeMap: {
        [StateChange.Agent.ALIVE]: (g: any) => {
            i: any;
        };
        [StateChange.Agent.TELEPORT]: (g: any) => void;
        [StateChange.Agent.JET_START]: () => void;
        [StateChange.Agent.JET_STOP]: () => void;
        [StateChange.Agent.HEALTH]: (g: any) => void;
        [StateChange.Agent.BURN]: (g: any) => void;
        [StateChange.Agent.SLUDGE]: (g: any) => void;
        [StateChange.Agent.BALL_CHARGE]: (g: any) => void;
        [StateChange.Item.RELOAD]: (g: any) => void;
        [StateChange.Item.INIT_USE]: (g: any) => {
            i: any;
            bowTensionStarted: any;
        } | undefined;
        [StateChange.Item.USE]: (g: any) => {
            i: any;
            bowTensionStarted: null;
        } | undefined;
        [StateChange.Item.STOP_USE]: (g: any) => {
            i: any;
            bowTensionStarted: null;
        } | undefined;
        [StateChange.Item.EQUIP]: (g: any) => void;
        [StateChange.Item.CARRY_PRIMARY]: (g: any) => void;
        [StateChange.Item.CARRY_SECONDARY]: (g: any) => void;
        [StateChange.Item.CARRY_BELT]: (g: any) => void;
        [StateChange.Item.DROP]: (g: any) => void;
        [StateChange.Item.REMOVE_PRIMARY]: (g: any) => void;
        [StateChange.Item.REMOVE_SECONDARY]: (g: any) => void;
        [StateChange.Item.REMOVE_BELT]: (g: any) => void;
        [StateChange.Item.GORE]: (g: any) => void;
    };
    fireDeath: boolean;
    deathFlail: boolean;
    ballCharge: boolean;
    teamTrail: any;
    suppressTerrainGore: boolean | undefined;
    jetting: boolean | undefined;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any, f?: any);
    init(): void;
    applyState(a: any): void | null;
    setAnimations(a: any): void;
    setAmmoReload(a: any, b: any, c?: boolean): void;
    equip(a: any): void;
    carryPrimary(a: any): void;
    carrySecondary(a: any): void;
    carryBelt(a: any): void;
    removePrimary(a: any): void;
    removeSecondary(a: any): void;
    removeBelt(a: any): void;
    drop(a: any): void;
    setItemGore(a: any): void;
    getItemCustomTexture /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    onSpawn(): void;
    onDissolve(): void;
    update(): void;
    setHealth(a: any): void;
    setAlive(a: any): {
        i: any;
    };
    startJetting(): void;
    setJetUnderwaterVisual(a: any): void;
    getUnderwaterJetEmitters(): any[];
    updateUnderwaterJetEmitterOffsets(): void;
    stopUnderwaterJetEmitters(): void;
    startJetVisual(): void;
    ensureJetVisualAttached(): boolean;
    stopJetting(a?: boolean): void;
    shouldKeepJetVisualDuringRoll(): boolean;
    stopJetVisual(a?: boolean): void;
    teleport(a: any): void;
    addEmitter(a: any): void;
    removeEmitter(a: any): void;
}
declare var terrainmovement: {};
declare class TerrainMovement {
    static hasCeilingContact /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    static groundFollowState(a: any): any;
    static supportVelocity /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): null;
    static groundFollowSupport /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    static isGroundLocomotion /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static getGroundWalkForce /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    static groundFollowWeight(a: any): number;
    static groundFollowWalkWeight(a: any): number;
    static groundFollowSlopeWeight(a: any): number;
    static groundFollowLength /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
    static groundFollowLengthWeight(a: any): number;
    static followGroundVelocity /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): boolean;
    static groundFollowRay /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): -1 | null;
    static groundFollowFace /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    static groundFollowEdge /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static surfaceAt /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    static groundFollowContinuous /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): boolean;
    static updateCrouchAngle(a: any, b: any, c: any, d: any, e?: number): boolean;
    static updateProneSupport(a: any): boolean;
    static getProneCrawlForce /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    static getProneAngle(a: any, b: any, c: any, d: any, e?: number, f?: boolean, g?: boolean, h?: number): any;
    static getSwimSlope(a: any): number;
    static proneSupportRay /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): -1 | null;
    static setRollAngle /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    static setRollAngleStep /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static rollSurfacePose /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): boolean;
    static spansRoll /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
    static rollSurfaceFixture(a: any): boolean;
    static rollSurfaceVertex /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): void;
    static rollSurfaceRay /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): -1 | null;
    static rollSupportRay /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): -1 | 0;
    static proneBounds /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static rollSupport /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): number;

    static ceilingManifold: any;
    static ceilingSupport: any;
    static crawlForce: any;
    static crawlManifold: any;
    static groundFollowScratch: any;
    static proneManifold: any;
    static proneRay: any;
    static rollScratch: any;}
declare var matchshape: {};
declare class MatchShape {
    m_type: number;
    m_radius: any;
    m_p: {
        x: any;
        y: any;
    } | undefined;
    m_centroid: {
        x: number;
        y: number;
    } | undefined;
    m_vertexCount: number | undefined;
    m_vertices: {}[] | undefined;
    m_normals: {}[] | undefined;
    constructor(a: any);
    SetAsOrientedBox(a: any, b: any, c: any, d?: number): void;
    polygon(a: any): void;
    GetType(): number;
    ComputeAABB /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    TestPoint /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
}
declare var actorhitboxes: {};
declare class ActorHitboxes {
    static proneSlopeLowering /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    static encodePose(a: any): number | undefined;
    static decodePose /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static create(a: any, b: any, c: any, d: any, e: any, f: any, g?: number): {
        scale: number;
        simplified: boolean;
        dimensions: number;
        proxyBody: any;
        fixtures: never[];
        damageVolumes: never[];
        bodies: never[];
        fixtureRebuilds: number;
        poseRevision: number;
        layout: {
            standing: {
                head: {
                    x: number;
                    y: number;
                    angle: number;
                };
                torso: {
                    x: number;
                    y: number;
                    angle: number;
                };
                legs: {
                    x: number;
                    y: number;
                    angle: number;
                };
            };
            compact: {
                head: {
                    x: number;
                    y: number;
                    angle: number;
                };
                torso: {
                    x: number;
                    y: number;
                    angle: number;
                };
                legs: {
                    x: number;
                    y: number;
                    angle: number;
                };
            };
            crouching: {
                head: {
                    x: number;
                    y: number;
                    angle: number;
                };
                torso: {
                    x: number;
                    y: number;
                    angle: number;
                };
                legs: {
                    x: number;
                    y: number;
                    angle: number;
                };
            };
            prone: {
                y: number;
                headOffset: number;
                legsOffset: number;
                torsoAngle: number;
                legsAngle: number;
            };
        };
    };
    static updatePose /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
}
declare namespace ActorHitboxes {
    var Layouts: string[];
    var NextContactKey: number;
}
declare var ballcharge: {};
declare class BallCharge {
    static wantsCharge /** @param {any} a @param {any} [b] */(a: any, b?: any): b is never;
    static consumeAmmo /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static damageFraction /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    static trackContact /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    static flushImpacts /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static trackThrownContact /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static rise /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static sync /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static areEnemies /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static solveContact /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
}
declare namespace BallCharge {
    var RESTITUTION: number;
    var AMMO: number;
    var BOUNCE_COST: number;
    var DURATION: number;
    var RELOAD_SECONDS: number;
    var RISE_SPEED: number;
    var RISE_ACCELERATION: number;
}
declare var burningfire: {};
declare class BurningFire extends PIXI.Mesh {
    eventMode: string;
    shape: any;
    size: number;
    phase: number;
    lastTime: number | null;
    originX: number;
    originY: number;
    unit: number;
    rootX: number;
    rootY: number;
    lagX: Float32Array<ArrayBuffer>;
    lagY: Float32Array<ArrayBuffer>;
    spine: Float32Array<ArrayBuffer>;
    world: PIXI.Matrix;
    heat: number;
    lit: boolean;
    onRender: () => void;
    static HasColor(a: any): boolean;
    constructor(a: any, b?: any);
    setLit(a: any): void;
    locate(a: any): void;
    writeCores /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    build(): void;
    toWorld(a: any): PIXI.Matrix;
    getLayer(a: any): any;
    writeWorldQuad /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any): any;
    writeQuad /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): any;
    updateLag /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    destroy(a: any): void;
    static getLayout(a: any): any;
    static getTexture(a: any): any;
    static getHeat(): any;
    static drawSheet(a: any): Uint8Array<ArrayBuffer>;
}
declare namespace BurningFire {
    var NODES: number;
    var MAX_TRAIL: number;
    var TRAIL_MS: number;
    var EXTINGUISH_MS: number;
    var TELEPORT_DISTANCE: number;
    var FLAME_FPS: number;
    var FLAME_WIDTH: number;
    var FLAME_HEIGHT: number;
    var FLAME_COLUMNS: number;
    var FLAME_ROWS: number;
    var SHEET_WIDTH: number;
    var SHEET_HEIGHT: number;
    var Textures: any;
    var heatMap: any;
    var Frames: {
        flames: number[][];
        halo: number[];
        eye: number[];
        ember: number[];
        glint: number[];
    };
    var Palettes: {
        red: number[][];
        green: number[][];
        blue: number[][];
        pink: number[][];
        yellow: number[][];
        violet: number[][];
    };
}
declare var burninglimb: {};
declare class BurningLimb extends BurningFire {
    player: any;
    part: any;
    static Create(a: any): BurningLimb[];
    static SlotKey(a: any): string;
    constructor(a: any, b?: any, c?: any, d?: any);
    follow(): void;
    locate(a: any): void;
    writeCores /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    getLayer(): any;
    static IsSlim(a: any): boolean;
}
declare namespace BurningLimb {
    var TEXTURE_SCALE: number;
    var Slots: {
        hands: {
            parts: string[];
            shape: {
                upright: boolean;
                halo: number;
                haloX: number;
                haloY: number;
                embers: number;
                spread: number;
                cores: number;
                core: {
                    width: number;
                    height: number;
                    y: number;
                };
                tongues: {
                    x: number;
                    y: number;
                    length: number;
                    width: number;
                    lean: number;
                    root: number;
                    frame: number;
                    rate: number;
                    offset: number;
                }[];
            };
        };
        feet: {
            parts: string[];
            shape: {
                upright: boolean;
                halo: number;
                haloX: number;
                haloY: number;
                embers: number;
                spread: number;
                cores: number;
                core: {
                    width: number;
                    height: number;
                    y: number;
                };
                tongues: {
                    x: number;
                    y: number;
                    length: number;
                    width: number;
                    lean: number;
                    root: number;
                    frame: number;
                    rate: number;
                    offset: number;
                }[];
            };
        };
    };
    var Fit: {
        armleftlower: {
            left: {
                x: number;
                y: number;
            };
            right: {
                x: number;
                y: number;
            };
            slim: {
                x: number;
                y: number;
            };
        };
        armrightlower: {
            left: {
                x: number;
                y: number;
            };
            right: {
                x: number;
                y: number;
            };
            slim: {
                x: number;
                y: number;
            };
        };
        legleftlower: {
            left: {
                x: number;
                y: number;
            };
            right: {
                x: number;
                y: number;
            };
            slim: {
                x: number;
                y: number;
            };
        };
        legrightlower: {
            left: {
                x: number;
                y: number;
            };
            right: {
                x: number;
                y: number;
            };
            slim: {
                x: number;
                y: number;
            };
        };
    };
}
declare var player: {};
declare class Player extends Agent {
    jetBlockedSeq: any;
    predictedFire: any;
    webMovementMultiplier: any;
    pendingJetSample: any;
    jetPressSeq: any;
    jetPressTicks: any;
    predictedRecoilForceX: any;
    waterEntryStep: any;
    groundOffset: any;
    explosionScorched: any;
    paintStepFrames: any;
    paintedBodyparts: any;
    corpseDespawned: any;
    mouthBloodEmitter: any;
    nextBurnSpreadTime: any;
    fatalBloodHitPart: any;
    deathOrder: any;
    neckBloodEmitter: any;
    spawnProtectionFadeStart: any;
    presentationPoseCulled: any;
    proneSlideDustFrames: any;
    spawnProtectionBubble: any;
    ragdollPresentationTick: any;
    weaponPresentationPass: any;
    suppressSpawnEffects: any;
    presentationManager: any;
    walkAcceleration: any;
    paintMarks: any;
    paintBurst: any;
    authoritativeSubmerged: any;
    sid: any;
    externalForceX: any;
    externalForceY: any;
    externalForceEndTick: any;
    isZombie: any;
    contrastGlow: any;
    pistolDirectionOrigin: PIXI.Point | undefined;
    pistolDirectionTip: PIXI.Point | undefined;
    effectHandPoint: {
        x: number;
        y: number;
    } | undefined;
    breathPose: Float64Array<ArrayBuffer> | undefined;
    legDrawOrderParent: any;
    legDrawOrderFacingLeft: any;
    armDrawOrderFacingLeft: any;
    bowAimMotion: number | undefined;
    breathPoseParts: number | undefined;
    bufferedRig: {
        limbs: Float64Array<ArrayBuffer>;
        state: {
            animationTicks: {};
        };
    } | undefined;
    bufferedPoseInUse: any;
    armDrawOrderParent: any;
    calculatedWeaponPose: any;
    effectWeaponDisplay: any;
    effectWeaponPoint: any;
    runSwingLocal: any;
    runSwingInverse: any;
    runSwingTransform: any;
    runSwingPhase: any;
    runSwingParts: any;
    runSwingGlobal: any;
    weaponBashFrame: any;
    weaponRollPoseActive: any;
    runSwingWeight: number | undefined;
    bowChargeEmitter: any;
    secondaryGearSway: number | undefined;
    reloadAnimationStopped: boolean | undefined;
    simulationEffectScope: any;
    presentationPending: any;
    ballChargeEmitters: any;
    proneWeaponPoseY: any;
    proneWeaponExitAt: any;
    _gearArmHiddenForProneEnd: any;
    bowDrawingUpperArm: any;
    bowDrawingLowerArm: any;
    proneWeaponPoseX: any;
    bowHoldingUpperContainer: any;
    bowHoldingShoulder: any;
    bowDrawingArm: any;
    bowDrawingLowerVisual: any;
    bowHoldingUpperArm: any;
    pistolGestureWrist: any;
    bowHoldingUpperVisual: any;
    bowDrawingUpperVisual: any;
    pistolBackMatrix: any;
    pistolShoulder: any;
    pistolGestureElbow: any;
    pistolRearArms: any;
    pistolBackOrigin: any;
    pistolBackPosition: any;
    pistolArmSources: any;
    pistolArmCopies: any;
    pistolBackArms: any;
    pistolPoseGuns: any;
    pistolPose: any;
    effectPistolPoint: any;
    pistolArms: any;
    pistolAimPoint: any;
    pistolLeftShoulder: any;
    pistolOtherShoulder: any;
    weaponArmAlignmentEnd: any;
    supportHandTarget: any;
    upperArmDebugOpacity: any;
    suicideDeath: any;
    crouchOffsetWeapon: any;
    weaponArmAlignmentOrigin: any;
    spawnFadePending: any;
    electricDeath: any;
    beltPresentedAt: any;
    beltDeathAt: any;
    beltPreviousVx: any;
    beltAmmoCount: any;
    beltGravityOrigin: any;
    beltGravityTip: any;
    secondaryItem: any;
    beltItemType: any;
    beltGearContainer: any;
    appearanceReady: Promise<boolean> | undefined;
    simulationWeaponX: any;
    g: {
        z: number;
        onImpact: never[];
        onAdd: any[];
        animate: boolean;
    };
    bot: boolean;
    hasBandana: boolean;
    bodyPartScale: number;
    useOptimizedTextures: boolean;
    leftNinjaSleeve: boolean;
    rightNinjaSleeve: boolean;
    leftKneeOverlap: boolean;
    rightKneeOverlap: boolean;
    clanId: any;
    clanName: any;
    audio: {
        onContact: {
            audio: Howl;
            delta: number;
        }[][];
        onAdded: {
            audio: Howl;
        }[];
    };
    input: InputState;
    gearContainer: PIXI.Container<PIXI.ContainerChild>;
    secondaryGearContainer: PIXI.Container<PIXI.ContainerChild>;
    presentedAimWeapon: any;
    primaryItem: any;
    facingDir: number;
    facing: any;
    virtualFacing: number;
    hasTurned: boolean;
    isLocal: boolean;
    facingChanged: boolean;
    isPlayer: boolean;
    tracking: boolean;
    lastInjuredTime: number;
    spawnProtectedUntil: number;
    age: number;
    cursorDistance: number;
    pointer: {
        x: number;
        y: number;
    };
    offset: {
        x: number;
        y: number;
    };
    animFns: any[];
    doMagicBound: () => void;
    doTossBound: () => void;
    head: GameObject;
    torsoupper: GameObject;
    torsolower: GameObject;
    armleftupper: GameObject;
    armleftlower: GameObject;
    armrightupper: GameObject;
    armrightlower: GameObject;
    legleftupper: GameObject;
    legleftlower: GameObject;
    legrightupper: GameObject;
    legrightlower: GameObject;
    jetFuel: number;
    maxJetFuel: number;
    proneRight: boolean;
    proneLeft: boolean;
    prone: boolean;
    crouching: boolean;
    jetting: boolean;
    moveTimer: number;
    weaponBashCount: number;
    punchCount: number;
    breathing: number;
    gearArmOffsetY: number;
    gearArmOffsetX: number;
    reloadCount: number;
    presentedAge: number;
    breathHeadX: number;
    breathHeadY: number;
    breathTorsoX: number;
    breathTorsoY: number;
    breath: number;
    breathSway: number;
    breathWeight: number;
    gearArmRight: any;
    gearArmLeft: any;
    hostile: boolean;
    hostileHeadGlow: any;
    ragdoll: {
        head: GameObject;
        armrightlower: GameObject;
        armrightupper: GameObject;
        torsoupper: GameObject;
        torsolower: GameObject;
        armleftlower: GameObject;
        armleftupper: GameObject;
        legrightlower: GameObject;
        legrightupper: GameObject;
        legleftlower: GameObject;
        legleftupper: GameObject;
    };
    bodyparts: GameObject[];
    limbFires: BurningLimb[];
    static get geometry(): any;
    declarePlayerFields(): void;
    constructor(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k: any, l?: string, m?: boolean);
    applyLoadedAppearance(a: any): void;
    setHostile(a: any): void;
    updateHostileHeadGlowVisibility(): void;
    applyMapVisualStyle(): void;
    styleVisualForMap(a: any): void;
    cacheBodyPartBaseScale(a: any): void;
    applyBodyPartVisualScale(a: any): void;
    applyBodyPartScale(): void;
    applyLowerArmTextureScale /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    applyLowerArmFacingTexture /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    syncLowerArmFacingTextures(a: any): void;
    init(): void;
    onSpawn(): void;
    equip /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    carryPrimary /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    carrySecondary /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    carryBelt /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    updateBeltAmmo(a: any): void;
    setBeltAmmo(a: any): void;
    presentBelt(a: any): void;
    removePrimary(a: any): null;
    removeSecondary(a: any): null;
    removeBelt(a: any): null;
    drop(a: any): void;
    setHealth(a: any): void;
    hasAnim(a: any): boolean;
    setAnimations(a: any): void;
    doMagic(): void;
    doToss(): void;
    getPaintBodypartVisual(a: any): any;
    syncPaintSmudges(): void;
    setLimbGoreTexture /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    restoreDeadUpperArmOrientation(): void;
    completeSpawnFade(): void;
    setAlive(a: any): {
        i: any;
    };
    addInjury /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    clearInjuryVisuals(): void;
    removeInjuries(a: any): void;
    hideLeftArm(): void;
    hideRightArm(): void;
    restoreCrouchedWeaponOffset(): void;
    applyCrouchedWeaponOffset(): void;
    syncWeaponUpperArms(): void;
    syncWeaponSupportHand(a: any): void;
    restoreUpperArmDebugOpacity(): void;
    applyUpperArmDebugOpacity(): void;
    static getPistolUpperArmLength /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    getPistolShoulder /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): PIXI.PointData | null;
    calculatePistolPose(a?: boolean): any;
    getSimulationPistolPoint(a: any, b?: any, c?: any, d?: number): any;
    syncPistolGrip(): void;
    layoutPistolGrip(): number;
    isPistolGestureActive(): any;
    syncPistolGesture(): void;
    isWeaponRollPoseActive(): any;
    getWeaponRollRotation(): any;
    syncBowPresentation(): void;
    syncBowHoldingArm(): void;
    layoutBowHoldingArm(): boolean;
    isWeaponProne(): boolean;
    blendProneExitWeaponPose(a: any): void;
    getGearArmLeftY(): number;
    getProneLeftGearArmRotationOffset(): number;
    syncProneEndArmVisibility(a?: any, b?: any): void;
    enableLocalPresentationSmoothing(a?: {}): void;
    setLocalPresentationSmoothingEnabled(a: any): void;
    setSpawnProtectionTicks(a: any, b?: number): void;
    isSpawnProtected(a?: number): boolean;
    static getCurrentTime(): number;
    get simulationEffects(): any;
    set simulationEffects(a: any);
    update /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    stopBallChargeVisual(): void;
    updateBallChargeVisual(a: any): void;
    stopBowChargeVisual(): void;
    updateBowChargeVisual(): void;
    advanceJetFuel(a: any): void;
    advanceSimulation(a: any, b?: boolean): void;
    isRunSwingAllowed(): boolean;
    advanceRunSwing(a: any): void;
    restoreRunSwing(): void;
    presentRunSwing(): void;
    calculateWeaponPose(a: any, b?: boolean): any;
    getWeaponPoseUpperArmRotation /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): null;
    getSimulationWeaponPoint(a: any, b?: any): any;
    static transformPosePoint /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): null;
    sampleBufferedRig /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        limbs: Float64Array<ArrayBuffer>;
        state: {
            animationTicks: {};
        };
    };
    static createBufferedRagdoll(a: any): {
        body: string;
        ragdoll: any;
        ref: {};
        animate: {};
        animating: {};
        local: boolean;
        active: boolean;
        posePosition: {
            x: number;
            y: number;
        };
    };
    presentBufferedPose(a: any): void;
    present(a: any, b: any, c: any, d?: boolean): void;
    syncJetpackFacing(): void;
    presentLegOffsets /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    isResting(): boolean;
    static breathWave(a: any): number;
    advanceBreathing(a: any): void;
    restoreBreathing(a: any): void;
    offsetBreathingPart /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    presentBreathing(): void;
    presentBreathingLegs(): void;
    updateFacing(a: any): void;
    updateFacingDir(a: any, b?: boolean): void;
    getLegFacingLeft(): any;
    invalidateBodyPartDrawOrder(): void;
    swapBodyPartDrawOrder /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    syncLegDrawOrder(a: any): boolean;
    updateBodyOrientation(a?: boolean, b?: any): boolean;
    getWeaponRotation(): number;
    getPrimaryAnchor(a: any): any;
    updateOffset(): void;
    static isFiniteNumber(a: any): boolean;
    static isFiniteVec2(a: any): boolean;
    static sanitizeVec2(a: any, b: any, c?: any): null;
    static getRagdollFollowVelocity(a: any, b?: any): null;
    static getGoreTextureScale(a: any): number;
    static getRagdollAnimation /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static getMovementAwareRagdollAnimationId /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static resetRagdollMotion(a: any): void;
    static getRagdollScratch(a: any): any;
    static isDetailedRagdollPoseVisible(a: any, b: any, c: any, d?: number): boolean;
    static updateRagdollSolverLOD(a: any): void;
    static requiresContinuousRagdollPose(a: any): any;
    static shouldUpdateDetailedRagdollPose /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static getProneEndShoulderTarget /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): number;
    static updateProneEnd /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static isGroundedStanding(a: any): boolean;
    static getRunSlope(a: any, b?: boolean): number;
    static projectStandingJoint(a: any, b: any, c: any, d: any, e?: number, f?: number, g?: boolean): void;
    static clampKneeAngle /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    static getTurns(a: any): number;
    static getRagdollLegFacingLeft(a: any): any;
    static setRagdollKneeLimits(a: any, b: any, c?: any): void;
    static sampleBowDraw /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static getUprightSwimDirection(a: any): -1 | 0 | 1;
    static sampleSwimLeg /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): number;
    static sampleProceduralMotor /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): number;
    static restoreRagdollPose /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static animateRagdoll(a: any, b?: boolean, c?: boolean): void;
    applyPrimaryItemDisplayScale(): void;
    applySecondaryItemDisplayScale(): void;

    static BELT_TEXTURES: any;
    static LEG_ANIMATION_SIDES: any;
    static runSlopeManifold: any;}
declare namespace Player {
    var _m: {
        onContact: {
            audio: Howl;
            delta: number;
        }[][];
        onAdded: {
            audio: Howl;
        }[];
    };
    export { _m as Audio };
    export var Input: InputState;
    export var FACING_LEFT: number;
    export var FACING_RIGHT: number;
    export var DEBUG_UPPER_ARM_ORIENTATION: boolean;
    export var FULL_HEALTH: number;
    export var ENERGY: number;
    export var MAX_RAGDOLL_FOLLOW_SPEED: number;
    export var SERVER_TICK_DURATION_MS: number;
    export var OFFSCREEN_RAGDOLL_UPDATE_DIVISOR: number;
    export var RAGDOLL_DETAIL_RADIUS: number;
    export var RAGDOLL_SOLVER_LOD_RADIUS: number;
    export var OFFSCREEN_RAGDOLL_VELOCITY_ITERATIONS: number;
    export var OFFSCREEN_RAGDOLL_SOLVE_INTERVAL_MS: number;
    export var DEAD_RAGDOLL_VELOCITY_ITERATIONS: number;
    export var DEAD_BODY_DESPAWN_MS: number;
    export var DEAD_BODY_FADE_MS: number;
    export var ELECTRIC_DEATH_DURATION_MS: number;
    export var ELECTRIC_DEATH_FADE_MS: number;
    export var ZERO_VECTOR: {
        x: number;
        y: number;
    };
    export var RUN_SWING_ARMS: string[];
    export var RUN_SWING_PROPERTIES: string[];
    export var RUN_HUNCH_JOINTS: string[];
    export var ARM_JOINTS: string[];
    export var BUFFERED_RIG_PARTS: string[];
    export var SWIM_PHASE_STEP: number;
    export var KNEE_JOINTS: string[];
    export var KNEE_LIMIT_SLOP: number;
    export var ROLL_JOINTS: (string | boolean)[][];
    export var LIVE_GORE_TEXTURE_SCALE: number;
    export var DEAD_GORE_TEXTURE_SCALE: number;
    export var BODY_PART_SCALE: number;
    export var WEAPON_DISPLAY_SCALE: number;
    export var MAP_STYLE_TINT: number;
    export var LEG_STANCE_OFFSET: number;
    export var UPPER_CHEST_FORWARD_OFFSET: number;
    export var BREATH_RATE: number;
    export var BREATH_FADE_IN_TICKS: number;
    export var BREATH_FADE_OUT_TICKS: number;
    export var BREATH_PRONE_WEIGHT: number;
    export var BREATH_THIGH_LENGTH: number;
    export var BREATH_SHIN_LENGTH: number;
    export var BREATH_PARTS: string[];
    export var HEAD_FORWARD_OFFSET: number;
    export var PRONE_LEFT_GEAR_ARM_Y_OFFSET: number;
    export var PRONE_EXIT_WEAPON_BLEND_MS: number;
    export var PRONE_LEFT_GEAR_ARM_ROTATION_OFFSET: number;
    export var AMP_TABLE: {
        head: string[];
        torsoupper: string[];
        torsolower: string[];
        armleftupper: string[];
        armleftlower: string[];
        armrightupper: string[];
        armrightlower: string[];
        legleftupper: string[];
        legleftlower: string[];
        legrightupper: string[];
        legrightlower: string[];
        all: string[];
    };
    export var CONTACT_AMP_TABLE: {
        head: string[];
        torsoupper: string[];
        torsolower: string[];
        armleftupper: string[];
        armleftlower: string[];
        armrightupper: string[];
        armrightlower: string[];
        legleftupper: string[];
        legleftlower: string[];
        legrightupper: string[];
        legrightlower: string[];
    };
    export var REV_AMP_TABLE: {
        neckjoint: string[];
        torsojoint: string[];
        rightshoulderjoint: string[];
        leftshoulderjoint: string[];
        rightelbowjoint: string[];
        leftelbowjoint: string[];
        righthipjoint: string[];
        lefthipjoint: string[];
        rightkneejoint: string[];
        leftkneejoint: string[];
    };
}
declare var trainer: {};
declare class Trainer extends Player {
    constructor(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any);
}
declare var zombie: {};
declare class Zombie extends Player {
    isZombie: boolean;
    contrastGlow: PIXI.Graphics;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any);
    init(): void;
    createContrastGlow(): PIXI.Graphics;
    updateContrastGlowVisibility(): void;
    setAlive(a: any): any;
}
declare namespace Zombie {
    var Prefix: string;
    var TINT: number;
    var GLOW_TINT: number;
}
declare var prefablist: {};
declare const PrefabList: {
    Fist: number;
    ShotgunPellet: number;
    SubmachineGunBullet: number;
    LauncherNade: number;
    BarrettBullet: number;
    ShockRifleBullet: number;
    PulseGunBullet: number;
    FlameThrowerLiquid: number;
    RPGRocket: number;
    RifleBullet: number;
    LaserGunBullet: number;
    AK47Bullet: number;
    Nade: number;
    ClusterNade: number;
    ClusterNadeFragment: number;
    ShurikenBlade: number;
    DesertEagleBullet: number;
    SnowballProjectile: number;
    MinigunBullet: number;
    MAC10Bullet: number;
    Arrow: number;
    RLRocket: number;
    CarbineBullet: number;
    GhostLaser: number;
    Boomerang: number;
    M60Bullet: number;
    UziBullet: number;
    Paintball: number;
    PaintLine: number;
    PaintBalloon: number;
    FlakShell: number;
    FlakShrapnel: number;
    AnnihilatorMissile: number;
    DragunovBullet: number;
    SludgeGlob: number;
    SludgePuddle: number;
    SawedOffPellet: number;
    PaintballGun: number;
    LineGun: number;
    X75Nade: number;
    TinyShrapnel: number;
    GhostBotDebris1: number;
    GhostBotDebris2: number;
    GhostBotDebris3: number;
    Rifle: number;
    Shotgun: number;
    NadeLauncher: number;
    SubmachineGun: number;
    Chainsaw: number;
    Barrett: number;
    ShockRifle: number;
    PulseGun: number;
    FlameThrower: number;
    RPG: number;
    LaserGun: number;
    Shuriken: number;
    LinkGun: number;
    DesertEagle: number;
    Deagle: number;
    Snowball: number;
    AK47: number;
    Minigun: number;
    X75: number;
    MAC10: number;
    Bow: number;
    RocketLauncher: number;
    Carbine: number;
    BoomerangGun: number;
    M60: number;
    Uzi: number;
    Flakstorm: number;
    Annihilator: number;
    Dragunov: number;
    Sludger: number;
    SawedOff: number;
    GrappleGun: number;
    Bouncyball: number;
    HealthBox: number;
    NadeBox: number;
    ClusterNadeBox: number;
    SnowballBox: number;
    ShurikenBox: number;
    Flag: number;
    ShotgunAmmo: number;
    RifleAmmo: number;
    AK47Ammo: number;
    BarrettAmmo: number;
    ChainsawAmmo: number;
    DesertEagleAmmo: number;
    FlameThrowerAmmo: number;
    LaserGunAmmo: number;
    LinkGunAmmo: number;
    MAC10Ammo: number;
    MinigunAmmo: number;
    NadeLauncherAmmo: number;
    PulseGunAmmo: number;
    RPGAmmo: number;
    ShockRifleAmmo: number;
    SMGAmmo: number;
    X75Ammo: number;
    AnnihilatorAmmo: number;
    Gold: number;
    Ghost: number;
}, AgentMap: {
    1: typeof Zombie;
    2: typeof Trainer;
}, PrefabClasses: {
    1: typeof ShotgunPellet;
    2: typeof SubmachineGunBullet;
    3: typeof LauncherNade;
    4: typeof BarrettBullet;
    5: typeof ShockRifleBullet;
    6: typeof PulseGunBullet;
    7: typeof FlameThrowerLiquid;
    8: typeof RPGRocket;
    9: typeof RifleBullet;
    10: typeof LaserGunBullet;
    12: typeof AK47Bullet;
    20: typeof Nade;
    21: typeof ClusterNade;
    22: typeof ClusterNadeFragment;
    23: typeof ShurikenBlade;
    24: typeof DesertEagleBullet;
    25: typeof SnowballProjectile;
    26: typeof MinigunBullet;
    27: typeof X75Nade;
    28: typeof MAC10Bullet;
    29: typeof Arrow;
    30: typeof RLRocket;
    31: typeof CarbineBullet;
    32: typeof GhostLaser;
    33: typeof Boomerang;
    34: typeof M60Bullet;
    35: typeof UziBullet;
    36: typeof Paintball;
    37: typeof PaintLine;
    38: typeof PaintBalloon;
    39: typeof FlakShell;
    40: typeof FlakShrapnel;
    41: typeof AnnihilatorMissile;
    48: typeof DragunovBullet;
    49: typeof SludgeGlob;
    50: typeof SludgePuddle;
    51: typeof SawedOffPellet;
    101: typeof TinyShrapnel;
    102: typeof GhostBotDebris1;
    103: typeof GhostBotDebris2;
    104: typeof GhostBotDebris3;
    200: typeof Rifle;
    201: typeof Shotgun;
    202: typeof NadeLauncher;
    203: typeof SubmachineGun;
    204: typeof Chainsaw;
    205: typeof Barrett;
    207: typeof ShockRifle;
    208: typeof PulseGun;
    209: typeof FlameThrower;
    210: typeof RPG;
    211: typeof LaserGun;
    213: typeof LinkGun;
    214: typeof DesertEagle;
    226: typeof Deagle;
    227: typeof PaintballGunPrefab;
    228: typeof LineGunPrefab;
    216: typeof AK47;
    217: typeof Minigun;
    218: typeof X75;
    219: typeof MAC10;
    220: typeof Bow;
    221: typeof RocketLauncher;
    222: typeof Carbine;
    223: typeof BoomerangGun;
    224: typeof M60;
    225: typeof Uzi;
    229: typeof Flakstorm;
    230: typeof Annihilator;
    231: typeof Dragunov;
    232: typeof Sludger;
    233: typeof SawedOff;
    234: typeof GrappleGun;
    300: typeof Bouncyball;
    400: typeof HealthBox;
    401: typeof NadeBox;
    402: typeof ClusterNadeBox;
    403: typeof SnowballBox;
    404: typeof ShurikenBox;
    600: typeof Flag;
    700: typeof ShotgunAmmo;
    701: typeof RifleAmmo;
    702: typeof AK47Ammo;
    703: typeof BarrettAmmo;
    704: typeof ChainsawAmmo;
    705: typeof DesertEagleAmmo;
    706: typeof FlameThrowerAmmo;
    707: typeof LaserGunAmmo;
    708: typeof LinkGunAmmo;
    709: typeof MAC10Ammo;
    710: typeof MinigunAmmo;
    711: typeof NadeLauncherAmmo;
    712: typeof PulseGunAmmo;
    713: typeof RPGAmmo;
    714: typeof ShockRifleAmmo;
    715: typeof SMGAmmo;
    716: typeof X75Ammo;
    717: typeof AnnihilatorAmmo;
    800: typeof Gold;
    900: typeof Ghost;
};
declare var shockwavefilter: {};
declare class ShockwaveFilter extends PIXI.Filter {
    time: any;
    uniforms: any;
    constructor(a: any);
    apply /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    get center(): any;
    set center(a: any);
    get centerX(): any;
    set centerX(a: any);
    get centerY(): any;
    set centerY(a: any);
    get speed(): any;
    set speed(a: any);
    get amplitude(): any;
    set amplitude(a: any);
    get wavelength(): any;
    set wavelength(a: any);
    get brightness(): any;
    set brightness(a: any);
    get radius(): any;
    set radius(a: any);
}
declare namespace ShockwaveFilter {
    var DEFAULT_OPTIONS: {
        center: {
            x: number;
            y: number;
        };
        speed: number;
        amplitude: number;
        wavelength: number;
        brightness: number;
        radius: number;
        time: number;
    };
    var VertexSource: string;
    var FragmentSource: string;
    var Program: PIXI.GlProgram;
    var GpuSource: string;
    var GpuProgram: PIXI.GpuProgram;
}
declare var particleeffects: {}, PP: {
    AMOUNT: string;
    TEXTURE: string;
    TTL: string;
    TTL_MOD: string;
    SCALE: string;
    SCALE_CHANGE: string;
    SCALE_RANDOM: string;
    VELOCITY_STRETCH: string;
    VELOCITY_STRETCH_AMOUNT: string;
    ALPHA: string;
    ALPHA_CHANGE: string;
    GRAVITY_SCALE: string;
    ROTATION: string;
    ANGULAR: string;
    ANGULAR_RANDOM: string;
    VELOCITY_RANDOM: string;
    ORIGIN: string;
    FOREGROUND: string;
    FILTERS: string;
    ANCHOR: string;
    ANCHOR_RELATIVE: string;
    COLLIDE: string;
    TERRAIN_SPLASH: string;
    NORMAL: string;
    VELOCITY_MULTIPLIER: string;
    HORIZONTAL_DRAG: string;
    VELOCITY: string;
    EJECTION_ANGLE: string;
    EJECTION_DELTA: string;
    DELTA_RANDOM: string;
    VELOCITY_ALPHA_TTL: string;
    PREFAB: string;
    TYPE: string;
    RAY_DELTA: string;
    LOCAL: string;
    AMOUNT_RANDOM: string;
    SCALE_FACTOR: string;
    NORMAL_MULTIPLIER: string;
    APPEAR: string;
    CAM_JERK: string;
    CAM_SHAKE: string;
    GLOBAL: string;
    AUDIO: string;
    TINT: string;
    DYNAMIC_ALT: string;
    BUFFER_ID: string;
    ROPE: string;
    RANDOM_OFFSET: string;
    TRAIL: string;
    CORE: string;
};
declare const ParticleEffects: {
    LOCAL_LINK_GUN: number;
    LOCAL_SAW: number;
    LOCAL_PUNCH: number;
    LOCAL_EXP: number;
};
declare var PE: any;
declare var burnflamerope: {};
declare class BurnFlameRope extends PIXI.Container {
    target: any;
    ttl: number;
    duration: number;
    alphaDrop: number;
    phase: number;
    flameScale: number;
    flickerTime: number;
    intensity: number;
    flickerSpeed: number;
    lastUpdateTime: number;
    lastRoot: {
        x: number;
        y: number;
    };
    targetPosition: {
        x: number;
        y: number;
    };
    visualCenterOffset: {
        x: number;
        y: number;
    };
    accelerationY: number;
    accelerationX: number;
    lastMotionY: number;
    lastMotionX: number;
    motionY: number;
    motionX: number;
    lastAngle: any;
    angularMotion: number;
    sparkAccumulator: number;
    owner: any;
    onSpark: any;
    persistentBurn: boolean;
    extinguished: boolean;
    points: any[];
    previousPoints: any[];
    coreWidths: any[];
    glowWidths: any[];
    texture: any;
    ropeWidth: any;
    glowAlpha: number;
    coreAlpha: number;
    vertices: Float32Array<ArrayBuffer>;
    eventMode: string;
    batch: any;
    flameVisible: any;
    speedStretch: number | undefined;
    riseX: number | undefined;
    riseY: number | undefined;
    constructor(a: any, b?: any);
    onAddedToParent(a: any): void;
    get visible(): any;
    set visible(a: any);
    updateGeometry(): void;
    getPhysicsCullPosition(): {
        x: number;
        y: number;
    };
    updateOffscreen(): void;
    refresh(a?: number): void;
    update(): void;
    updateSparks(a: any, b: any, c?: number): void;
    emitSpark(): void;
    getTargetPosition(): {
        x: number;
        y: number;
    };
    getVisualCenterOffset(a: any): number;
    static length /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    static clamp /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
    static normalizeAngle(a: any): any;
}
declare namespace BurnFlameRope {
    var POINT_COUNT: number;
    var BASE_NODE_SPACING: number;
    var SEGMENT_SPACING_SCALE: number;
    var SPARK_EMISSION_SCALE: number;
    var TELEPORT_DISTANCE: number;
    var NODE_PROFILES: {
        attachmentBlend: any;
        speedLength: number;
        taper: number;
    }[];
    var FLICKER_STEPS: Readonly<{
        swayCos: number;
        swaySin: number;
        rippleCos: number;
        rippleSin: number;
        widthCos: number;
        widthSin: number;
    }>;
    var DEFAULT_TTL: number;
    var FX: any;
    var VERTEX_COUNT: number;
    var VERTEX_FLOATS: number;
    var GLOW_TINT: number;
    var CORE_TINT: number;
}
declare class BurnFlameBatch extends PIXI.Mesh {
    flameTexture: any;
    capacity: number;
    positionBuffer: PIXI.Buffer;
    uvBuffer: PIXI.Buffer;
    colorBuffer: PIXI.Buffer;
    indexBuffer: (h: any, k?: any, l?: any) => PIXI.Buffer;
    flames: any[];
    drawnFloats: number;
    eventMode: string;
    cullable: boolean;
    onRender: () => void;
    drawnBounds: PIXI.Bounds | undefined;
    constructor(a: any);
    static attach /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    build(): void;
    get bounds(): PIXI.Bounds;
    releaseDetached(a: any): void;
    resize(a: any): void;
    destroy(a: any): void;
    static packColor /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    static createUVs /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static createIndices(a: any): Uint16Array<ArrayBuffer>;
    static createShader(a: any): PIXI.Shader;
}
declare namespace BurnFlameBatch {
    var INITIAL_CAPACITY: number;
    var MAX_CAPACITY: number;
    var INDICES_PER_FLAME: number;
    var Layers: WeakMap<WeakKey, any>;
    var GlProgram: PIXI.GlProgram;
    var GpuProgram: any;
    var GlVertexSource: string;
    var GlFragmentSource: string;
    var GpuSource: string;
}
declare var goreribbon: {};
declare class GoreRibbon extends PIXI.MeshRope {
    target: any;
    points: any;
    nodes: any[];
    nodePool: {
        x: number;
        y: number;
    }[];
    lastSample: {
        x: number;
        y: number;
    };
    lastSampleInitialized: boolean;
    targetPosition: {
        x: number;
        y: number;
    };
    currentMaxLength: number;
    ttl: number;
    alphaDrop: number;
    baseAlpha: number;
    eventMode: string;
    isGoreRibbon: boolean;
    physicsCullPadding: number;
    extinguished: boolean | undefined;
    geometryRootX: any;
    geometryRootY: number | undefined;
    geometryVx: any;
    geometryVy: any;
    uvActivePoints: any;
    constructor(a: any, b?: any);
    installNarrowGeometry(): void;
    update(): void;
    getTargetAlpha(): number;
    updateOffscreen(): void;
    syncTargetFade(): void;
    rebuildLowSpeedPoints /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    clearNodes(): void;
    prependNode /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    sampleMovement(a: any): void;
    rebuildPoints(a: any): void;
    applyUvs(a: any): void;
    collapsePoints(a: any): void;
    static length /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    getPosition(): {
        x: number;
        y: number;
    };
}
declare namespace GoreRibbon {
    var POINT_COUNT: number;
    var NODE_SPACING: number;
    var MIN_VISIBLE_SPEED: number;
    var LOW_SPEED_GRAVITY_LIMIT: number;
    var STATIONARY_LENGTH: number;
    var HANG_LENGTH: number;
    var LENGTH_PER_SPEED: number;
    var MAX_LENGTH: number;
    var WIDTH_SCALE: number;
    var MIN_TINT_BRIGHTNESS: number;
    var MAX_TINT_BRIGHTNESS: number;
    var FX: {
        tex: string;
    };
}
declare var lightningbeamshader: {};
declare class LightningBeamShader {
    static Create(a: any): PIXI.Shader;
    static CreateBeam(a: any): PIXI.Mesh<PIXI.MeshGeometry, PIXI.Shader>;
    static UpdateGeometry(a: any, b: any, c: any, d: any, e: any, f?: number): number;
}
declare namespace LightningBeamShader {
    var HALF_WIDTH: number;
    var MAX_LENGTH: number;
    var VertexSource: string;
    var FragmentSource: string;
    var Program: PIXI.GlProgram;
    var GpuSource: string;
    var GpuProgram: PIXI.GpuProgram;
}
declare var projectiletrailrope: {};
declare class ProjectileTrailRope extends PIXI.MeshRope {
    points: any;
    targetPosition: {
        x: number;
        y: number;
    };
    launchPosition: PIXI.Point;
    historyX: Float32Array<ArrayBuffer>;
    historyY: Float32Array<ArrayBuffer>;
    ttl: number;
    alphaDrop: number;
    eventMode: string;
    isProjectileTrail: boolean;
    fadeComplete: boolean;
    releasing: boolean;
    target: any;
    arrowTrail: boolean | undefined;
    impactRecorded: boolean | undefined;
    nodeSpacing: number | undefined;
    fullAlphaSpeed: number | undefined;
    maxAlpha: number | undefined;
    fadeInRate: number | undefined;
    historyCount: number | undefined;
    lastSampleX: any;
    lastSampleY: any;
    constructor(a: any, b: any, c?: number);
    static configureLengthGradient(a: any): void;
    static getGradientTexture(a: any, b?: boolean): any;
    setRopeWidth(): void;
    getTargetPosition(): {
        x: number;
        y: number;
    };
    reset(a: any, b?: number): void;
    setLaunchPosition /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    recordImpact /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    clearHistory /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    prependHistoryPoint /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    recordPath /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updatePoints /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getTrailLength /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    approachAlpha /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static getSpeedAlpha(a: any, b?: number): number;
    update(a?: number): void;
    updateOffscreen(a?: number): void;
    beginFadeOut(): void;
    release(): void;
}
declare namespace ProjectileTrailRope {
    var POINT_COUNT: number;
    var NODE_SPACING: number;
    var DEFAULT_HEAD_WIDTH: number;
    var MIN_VISIBLE_SPEED: number;
    var FULL_ALPHA_SPEED: number;
    var MAX_ALPHA: number;
    var FADE_IN_PER_FRAME: number;
    var FADE_OUT_PER_FRAME: number;
    var SPEED_FADE_OUT_PER_FRAME: number;
    var MAX_LENGTH: number;
    var gradientTexture: any;
}
declare var teamtrail: {};
declare class TeamTrail extends ProjectileTrailRope {
    renderBehindActors: boolean;
    pathX: Float32Array<any>;
    pathY: Float32Array<any>;
    sampleTime: number;
    pathStale: boolean | undefined;
    speed: number | undefined;
    hasAnchor: boolean | undefined;
    anchorX: number | undefined;
    anchorY: number | undefined;
    constructor(a: any, b?: any);
    getTargetPosition(): {
        x: number;
        y: number;
    };
    static presentedX(a: any): any;
    static presentedY(a: any): any;
    sleep(): void;
    update(a?: number): void;
    updateOffscreen(): void;
}
declare namespace TeamTrail {
    var FX: any;
    var TEAM_MODES_ONLY: boolean;
    var WIDTH_ACROSS: number;
    var WIDTH_ALONG: number;
    var SAMPLE_FRAMES: number;
    var MIN_VISIBLE_SPEED: number;
    var FULL_ALPHA_SPEED: number;
    var MAX_ALPHA: number;
    var FADE_IN_PER_FRAME: number;
    var FADE_OUT_PER_FRAME: number;
    var TELEPORT_DISTANCE: number;
}
declare var paintballsprites: {};
declare function PaintTeamColor(a: any): number;
/** @param {any} a @param {any} [b] */ declare function PaintShotScale(a: any, b?: any): number;
/** @param {any} a @param {any} [b] @param {any} [c] */ declare function MixPaintColor(a: any, b?: any, c?: any): number;
declare class PaintTextures {
    static balloon(): any;
    static splash(a?: number): any;
    static rope(): any;

    static balloonTexture: any;
    static frames: any;
    static ropeTexture: any;
    static source: any;}
declare class PaintBalloonSprite extends PIXI.Sprite {
    constructor(a?: {});
    animate(a: any): void;
    init(): void;
}
declare class PaintBalloonIcon extends PIXI.Sprite {
    constructor();
}
declare class PaintballSprite extends PIXI.Container {
    head: PIXI.Sprite;
    paintStarted: number;
    constructor(a?: {});
    animate(a: any): void;
    init(): void;
}
declare class PaintBeamSprite extends PIXI.Container {
    eventMode: string;
    paintSegments: any;
    paintPoints: Float32Array<ArrayBuffer>;
    paintWidths: Float32Array<any>;
    paintProgress: Float32Array<any>;
    paintEnvelope: Float32Array<any>;
    ribbon: any;
    sheen: any;
    paintOutline: any;
    paintFX: PIXI.Graphics;
    constructor(a: any);
    updateRibbon /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    clear(): void;
    moveTo /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Graphics;
    circle /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): PIXI.Graphics;
    get context(): PIXI.GraphicsContext;
    containsPoint(a: any): any;
    destroy(): void;
}
declare class PaintLineSprite extends PIXI.Container {
    paint: PIXI.Graphics;
    progress: number;
    row: any;
    constructor(a: any);
    static profile(a: any): any;
    static draw(a: any, b: any, c?: number, d?: number): void;
    setPaint(a: any): void;
    init(): void;
}
declare namespace PaintLineSprite {
    var PASS_COUNT: number;
    var profiles: WeakMap<WeakKey, any>;
}
declare class PaintballGunSprite extends PIXI.Sprite {
    itemType: string;
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    modeLight: PIXI.Sprite;
    constructor(a?: {}, b?: boolean);
    static textureFor /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    setEraseMode(a: any): void;
    pointLeft(): void;
    pointRight(): void;
    init(): void;
    onUse(): void;

    static textures: Map<any, any>;}
declare class LineGunSprite extends PaintballGunSprite {
    constructor(a?: {});
}
declare var paintlinelayer: {};
declare class PaintLineLayer {
    parent: any;
    canvas: any;
    lines: Map<any, any>;
    chunks: Map<any, any>;
    dirty: Set<any>;
    layers: any[];
    drawing: Set<any>;
    shrinking: Set<any>;
    tips: Map<any, any>;
    viewX: any;
    viewY: any;
    viewWidth: any;
    viewHeight: any;
    constructor(a: any, b?: any);
    ensureLayers(): void;
    key(a: any): string;
    add(a: any, b?: boolean): void;
    tipKey /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): string;
    releaseTip(a: any): void;
    drawTo /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    setPaint(a: any): void;
    updateWidth(a: any): void;
    updateDrawing(): void;
    touch(a: any, b?: number): void;
    isAnimating(a: any): any;
    createBatch(a: any): {
        lines: Set<any>;
        dirtyPasses: number;
        graphics: any;
    };
    rebatch /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    wet /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    remove(a: any): void;
    updateChunkVisibility(a: any): void;
    updateViewport(): void;
    flush(): void;
    clear(): void;
}
declare namespace PaintLineLayer {
    var BATCH_SIZE: number;
}
declare var painteffects: {};
declare class PaintSplashRope extends PIXI.MeshRope {
    spine: PIXI.Point[];
    eventMode: string;
    constructor();
    updatePaint /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare class PaintEffects {
    canvas: any;
    drops: any[];
    freeDrops: any[];
    shots: Map<any, any>;
    freeRopes: any[];
    wet: Map<any, any>;
    decals: any[];
    layer: PIXI.Container<PIXI.ContainerChild>;
    playerSplashLayer: PIXI.Container<PIXI.ContainerChild> | undefined;
    popBudget: any;
    constructor(a: any);
    attachLayer(a?: PIXI.Container<PIXI.ContainerChild>): void;
    addShot(a: any): void;
    removeShot(a: any): void;
    wetLine(a: any, b?: number): void;
    removeLine(a: any): void;
    drop(a: any, b: any, c: any, d: any, e: any, f?: number, g?: number, h?: number, k?: number, l?: boolean, m?: boolean, n?: boolean): void;
    freshPoint /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    muzzle /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    step /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    spray(a: any, b: any, c: any, d: any, e: any, f?: number, g?: number, h?: boolean): void;
    impact(a: any): void;
    cloud(a: any, b: any, c: any, d?: number, e?: number): void;
    popLine(a: any): void;
    balloonDecal /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    decal /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    update(a?: number): void;
    clear(): void;
}
declare var flameeffects: {};
declare class FlameEffects {
    canvas: any;
    shots: Map<any, any>;
    freeShots: any[];
    free: any[];
    textures: any[];
    glowTexture: any;
    layer: PIXI.ParticleContainer<PIXI.IParticle>;
    particles: PIXI.IParticle[];
    base: PIXI.ParticleContainer<PIXI.IParticle>;
    smoke: any;
    ember: any;
    constructor(a: any);
    createLayer(): PIXI.ParticleContainer<PIXI.IParticle>;
    attachLayer(): void;
    addShot(a: any): void;
    removeShot(a: any): void;
    acquire /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    isFull(): boolean;
    flame(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h?: number): void;
    spark /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    splash /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    emit(a: any, b: any, c?: number): void;
    update(a?: number): void;
    emitSmoke(a: any): void;
    clear(): void;
}
declare namespace FlameEffects {
    var MAX_PARTICLES: number;
    var MAX_PARTICLES_PERFORMANCE: number;
    var DEVELOPED_AGE: number;
    var MUZZLE_AGE: number;
    var MUZZLE_CLEAR: number;
    var MAX_STEP: number;
    var HEAT_TINTS: any[];
}
declare var fxtextures: {};
declare const FxTextures: {
    SIZE: number;
    COVERAGE: number;
    textures: null;
    get(): {
        puff: any;
        glow: any;
        size: number;
    };
    ramp(a: any, b?: any): null[];
};
declare var rocketeffects: {};
declare class RocketEffects {
    canvas: any;
    shots: Map<any, any>;
    freeShots: any[];
    free: any[];
    smokeTexture: any;
    glowTexture: any;
    smokeScale: number;
    smokeLayer: PIXI.ParticleContainer<PIXI.IParticle>;
    puffs: PIXI.IParticle[];
    fireLayer: PIXI.Container<PIXI.ContainerChild>;
    ember: any;
    constructor(a: any);
    static profile(a: any): any;
    static createProfiles(): any;
    attachLayers(): void;
    createPlume(): PIXI.Container<PIXI.ContainerChild>;
    addShot(a: any): void;
    removeShot(a: any): void;
    puff /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    spark(a: any, b: any, c: any, d: any, e: any, f?: number): void;
    updateShot /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(a?: number): void;
    clear(): void;
}
declare namespace RocketEffects {
    var MAX_PUFFS: number;
    var MAX_PUFFS_PERFORMANCE: number;
    var MAX_STEP: number;
    var TINT_STEPS: number;
    var profiles: any;
}
declare var bullettrails: {};
declare class BulletTrails {
    canvas: any;
    shots: Map<any, any>;
    fading: any[];
    free: any[];
    contrails: any[];
    freeContrails: any[];
    replayNormal: {
        x: number;
        y: number;
    };
    drawn: number;
    quads: number;
    pathOffsetX: number;
    pathOffsetY: number;
    time: number;
    positions: Float32Array<ArrayBuffer>;
    uvs: Float32Array<ArrayBuffer>;
    geometry: PIXI.MeshGeometry;
    positionBuffer: any;
    uvBuffer: any;
    idle: number;
    mesh: PIXI.Mesh<any, PIXI.TextureShader>;
    unflown: any;
    minX: number | undefined;
    minY: number | undefined;
    maxX: number | undefined;
    maxY: number | undefined;
    constructor(a: any);
    static profile(a: any): any;
    static isBolt(a: any): boolean;
    static replaysLaunch(a: any): boolean;
    static createProfiles(): any;
    static getTexture(): any;
    attachLayer(): void;
    addShot(a: any): void;
    removeShot(a: any): void;
    endAt /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static distance /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    nearViewport /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    measure(a: any): void;
    static path(a: any): {
        px: Float32Array<any>;
        py: Float32Array<any>;
        nx: Float32Array<any>;
        ny: Float32Array<any>;
        plane: Float64Array<any>;
    };
    start(a: any, b: any, c: any, d?: boolean): void;
    atHead /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    rejoin /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
    static sameHeading /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    startReplay /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    anchorLaunch(a: any, b?: boolean): void;
    alignFlightLine /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    settleFlightLine /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    advanceSettle /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    finishMuzzleAlignment(a: any): void;
    pastGate /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    recordFlight /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    advanceReplay /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    replayTo /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    finishReplay(a: any): void;
    settle(a: any): void;
    record /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    markSurface /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    beginContrail(a: any): void;
    addPoint(a: any, b: any, c: any, d: any, e: any, f?: number, g?: number): void;
    dropPoints /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    endContrail(a: any): void;
    contrailU(a: any): number;
    drawContrails(): void;
    contact /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    pathQuad(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k: any, l: any, m: any, n: any, p: any, q: any, r: any, t: any, u?: number): void;
    static surfaceWidth /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): number;
    quad(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k: any, l: any, m?: any): void;
    draw(a: any, b: any, c?: any, d?: any): void;
    update(a?: number): void;
    flush(a?: number): void;
    clear(): void;
}
declare namespace BulletTrails {
    var MAX_QUADS: number;
    var IDLE_FRAMES: number;
    var MAX_POINTS: number;
    var MAX_FADING: number;
    var JOIN_TOLERANCE: number;
    var REPLAY_FRAMES: number;
    var MAX_ANCHOR_DISTANCE: number;
    var MAX_REJOIN_SWEEPS: number;
    var MIN_SETTLE_FRAMES: number;
    var MAX_SETTLE_FRAMES: number;
    var END_TANGENT: number;
    var MAX_REPLAY_POINTS: number;
    var TEXTURE_SIZE: number;
    var BAND_SIZE: number;
    var BAND_BRIGHTNESS: number[];
    var MAX_CONTRAILS: number;
    var CONTRAIL_POINTS: number;
    var CONTRAIL_SPACING: number;
    var CONTRAIL_LIFE: number;
    var CONTRAIL_ALPHA: number;
    var CONTRAIL_X: number;
    var BEND_TANGENT: number;
    var profiles: any;
    var texture: any;
}
declare var explosioneffects: {};
declare class ExplosionEffects {
    canvas: any;
    puffTexture: any;
    glowTexture: any;
    unit: number;
    fireTextures: any[];
    smokeLayer: any;
    fireLayer: any;
    baseLayer: any;
    lightLayer: any;
    smoke: any;
    fire: any;
    light: any;
    free: any[];
    shockwaves: any[];
    waterCount: number;
    limit: number;
    reserve: number;
    left: number | undefined;
    top: number | undefined;
    right: number | undefined;
    bottom: number | undefined;
    constructor(a: any);
    available(): number;
    detailCount(a: any, b?: number): number;
    static profile(a: any): any;
    static createProfiles(): {
        annihilator: {
            sizeScale: number;
            flash: number;
            flashTint: number;
            bloom: number;
            bloomTint: number;
            fire: number;
            fireSpeed: number;
            fireSize: number;
            fireLife: number;
            heat: null[];
            smokeCount: number;
            smokeSpeed: number;
            smokeSize: number;
            smokeLife: number;
            smokeAlpha: number;
            smokeTints: null[];
            rays: string;
            crackle: number;
            crackleTint: number;
        };
        nade: {
            flash: number;
            flashTint: number;
            bloom: number;
            bloomTint: number;
            fire: number;
            fireSpeed: number;
            fireSize: number;
            fireLife: number;
            heat: null[];
            smokeCount: number;
            smokeSpeed: number;
            smokeSize: number;
            smokeLife: number;
            smokeAlpha: number;
            smokeTints: null[];
            rays: string;
            crackle: number;
        };
        heavy: {
            flash: number;
            flashTint: number;
            bloom: number;
            bloomTint: number;
            fire: number;
            fireSpeed: number;
            fireSize: number;
            fireLife: number;
            heat: null[];
            smokeCount: number;
            smokeSpeed: number;
            smokeSize: number;
            smokeLife: number;
            smokeAlpha: number;
            smokeTints: null[];
            rays: string;
            crackle: number;
        };
        rocket: {
            flash: number;
            flashTint: number;
            bloom: number;
            bloomTint: number;
            fire: number;
            fireSpeed: number;
            fireSize: number;
            fireLife: number;
            heat: null[];
            smokeCount: number;
            smokeSpeed: number;
            smokeSize: number;
            smokeLife: number;
            smokeAlpha: number;
            smokeTints: null[];
            rays: string;
            crackle: number;
        };
        cluster: {
            flash: number;
            flashTint: number;
            bloom: number;
            bloomTint: number;
            fire: number;
            fireSpeed: number;
            fireSize: number;
            fireLife: number;
            heat: null[];
            smokeCount: number;
            smokeSpeed: number;
            smokeSize: number;
            smokeLife: number;
            smokeAlpha: number;
            smokeTints: null[];
            rays: string;
            crackle: number;
            crackleTint: number;
        };
        flak: {
            flash: number;
            flashTint: number;
            bloom: number;
            bloomTint: number;
            fire: number;
            fireSpeed: number;
            fireSize: number;
            fireLife: number;
            heat: null[];
            smokeCount: number;
            smokeSpeed: number;
            smokeSize: number;
            smokeLife: number;
            smokeAlpha: number;
            smokeTints: null[];
            rays: string;
            crackle: number;
            crackleTint: number;
        };
        fragment: {
            flash: number;
            flashTint: number;
            bloom: number;
            bloomTint: number;
            fire: number;
            fireSpeed: number;
            fireSize: number;
            fireLife: number;
            heat: null[];
            smokeCount: number;
            smokeSpeed: number;
            smokeSize: number;
            smokeLife: number;
            smokeAlpha: number;
            smokeTints: null[];
            rays: string;
            crackle: number;
            crackleTint: number;
        };
    };
    static muzzleProfile(a: any): any;
    muzzle /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static impactProfile(a: any): any;
    impact(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h?: boolean, k?: boolean): void;
    laserImpact /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any): void;
    static waterProfile(a: any): any;
    water(a: any, b: any, c: any, d: any, e: any, f?: boolean): void;
    createLayer(a: any): any;
    attachLayers(): void;
    acquire(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k: any, l: any, m?: boolean): any;
    smokeDensity /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    burst /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    spawnShockwave /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    spawnMushroomCloud /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    updateLayer /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(a?: number): void;
    clear(): void;
}
declare namespace ExplosionEffects {
    var FLASH: number;
    var BLOOM: number;
    var FIRE: number;
    var CRACKLE: number;
    var SMOKE: number;
    var RAYS: number;
    var STREAK: number;
    var impactProfiles: any;
    var bloodMist: any;
    var laserSparkTints: any;
    var laserSmoke: any;
    var impactDust: any;
    var waterProfiles: any;
    var waterSpray: any;
    var TINT_STEPS: number;
    var MAX_PARTICLES: number;
    var MAX_PARTICLES_PERFORMANCE: number;
    var WATER_HEADROOM: number;
    var profiles: any;
    var muzzleProfiles: any;
    var muzzleSmoke: any;
}
declare var animations: {};
/** @param {any} a @param {any} [b] */ declare function Animation(a: any, b?: any): void;
declare namespace Animation {
    var STAND: string;
    var WALK_LEFT: string;
    var WALK_RIGHT: string;
    var CROUCH_LEFT: string;
    var CROUCH_RIGHT: string;
    var CROUCH_MOVE_LEFT: string;
    var CROUCH_MOVE_RIGHT: string;
    var HOLD_GUN_LEFT: string;
    var HOLD_GUN_RIGHT: string;
    var SCOPE_GUN_LEFT: string;
    var SCOPE_GUN_RIGHT: string;
    var THROW_NADE_LEFT: string;
    var THROW_NADE_RIGHT: string;
    var ROLL_LEFT: string;
    var ROLL_RIGHT: string;
    var JUMP_LEFT: string;
    var JUMP_RIGHT: string;
    var THROW_LEFT: string;
    var THROW_RIGHT: string;
    var JET_LEFT: string;
    var JET_RIGHT: string;
    var RELOAD_LEFT: string;
    var RELOAD_RIGHT: string;
    var PUNCH_LEFT: string;
    var PUNCH_RIGHT: string;
    var FALL_LEFT: string;
    var FALL_RIGHT: string;
    var PRONE_LEFT: string;
    var PRONE_RIGHT: string;
    var PRONE_SCOPE_LEFT: string;
    var PRONE_SCOPE_RIGHT: string;
    var PRONE_END: string;
    var PRONE_MOVE_LEFT: string;
    var PRONE_MOVE_RIGHT: string;
    var SWITCH_LEFT: string;
    var SWITCH_RIGHT: string;
    var JUMP_LEFT_2: string;
    var JUMP_RIGHT_2: string;
    var SHOOT_BOW_LEFT: string;
    var SHOOT_BOW_RIGHT: string;
    var WAVE_LEFT: string;
    var WAVE_RIGHT: string;
    var SALUTE_LEFT: string;
    var SALUTE_RIGHT: string;
    var CHAT: string;
    var CHAT_END: string;
    var MAGIC_LEFT: string;
    var MAGIC_RIGHT: string;
    var TOSS_LEFT: string;
    var TOSS_RIGHT: string;
    var WEAPON_BASH_LEFT: string;
    var WEAPON_BASH_RIGHT: string;
    var FIREWORKS_LEFT: string;
    var FIREWORKS_RIGHT: string;
    var hasUprightJump: (a: any) => boolean;
    var isFloorJump: (a: any, b?: any, c?: any) => boolean;
    var DURATIONS: {};
    var REPEAT: {};
    var FIREWORKS_FUSE_TICKS: number;
    var ARM_PAIRS: {};
}
declare function StandAnimation(): void;
declare namespace StandAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function WalkLeftAnimation(): void;
declare namespace WalkLeftAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function WalkRightAnimation(): void;
declare namespace WalkRightAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    } | {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    } | {
        joint: string;
        frames: number[];
    };
}
declare function CrouchLeftAnimation(): void;
declare namespace CrouchLeftAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function CrouchRightAnimation(): void;
declare namespace CrouchRightAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function CrouchMoveLeftAnimation(): void;
declare namespace CrouchMoveLeftAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function CrouchMoveRightAnimation(): void;
declare namespace CrouchMoveRightAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function HoldGunLeftAnimation(): void;
declare namespace HoldGunLeftAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function HoldGunRightAnimation(): void;
declare namespace HoldGunRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ScopeGunLeftAnimation(): void;
declare namespace ScopeGunLeftAnimation {
    var gearOffset: {
        x: number;
        y: number;
    };
    var gearOffsetSteps: number;
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ScopeGunRightAnimation(): void;
declare namespace ScopeGunRightAnimation {
    var gearOffset: {
        x: number;
        y: number;
    };
    var gearOffsetSteps: number;
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ThrowNadeLeftAnimation(): void;
declare namespace ThrowNadeLeftAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ThrowNadeRightAnimation(): void;
declare namespace ThrowNadeRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function RollLeftAnimation(): void;
declare function RollRightAnimation(): void;
declare function JumpLeftAnimation(): void;
declare namespace JumpLeftAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function JumpRightAnimation(): void;
declare namespace JumpRightAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function ThrowLeftAnimation(): void;
declare namespace ThrowLeftAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ThrowRightAnimation(): void;
declare namespace ThrowRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function JetLeftAnimation(): void;
declare namespace JetLeftAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function JetRightAnimation(): void;
declare namespace JetRightAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function ReloadLeftAnimation(): void;
declare namespace ReloadLeftAnimation {
    var gearOffset: {
        x: number;
        y: number;
    };
    var gearOffsetSteps: number;
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ReloadRightAnimation(): void;
declare namespace ReloadRightAnimation {
    var gearOffset: {
        x: number;
        y: number;
    };
    var gearOffsetSteps: number;
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function PunchLeftAnimation(): void;
declare namespace PunchLeftAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function PunchRightAnimation(): void;
declare namespace PunchRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function WeaponBashLeftAnimation(): void;
declare namespace WeaponBashLeftAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function WeaponBashRightAnimation(): void;
declare namespace WeaponBashRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function FallLeftAnimation(): void;
declare namespace FallLeftAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function FallRightAnimation(): void;
declare namespace FallRightAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function ProneLeftAnimation(): void;
declare namespace ProneLeftAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function ProneRightAnimation(): void;
declare namespace ProneRightAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function ProneScopeGunLeftAnimation(): void;
declare namespace ProneScopeGunLeftAnimation {
    var gearOffset: {
        x: number;
        y: number;
    };
    var gearOffsetSteps: number;
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ProneScopeGunRightAnimation(): void;
declare namespace ProneScopeGunRightAnimation {
    var gearOffset: {
        x: number;
        y: number;
    };
    var gearOffsetSteps: number;
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ProneEndAnimation(): void;
declare namespace ProneEndAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
    var tlLeftHip: {
        joint: string;
        frames: any[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: any[];
    };
    var tlRightHip: {
        joint: string;
        frames: any[];
    };
    var tlRightKnee: {
        joint: string;
        frames: any[];
    };
}
declare function ProneMoveLeftAnimation(): void;
declare namespace ProneMoveLeftAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function ProneMoveRightAnimation(): void;
declare namespace ProneMoveRightAnimation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function SwitchLeftAnimation(): void;
declare namespace SwitchLeftAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function SwitchRightAnimation(): void;
declare namespace SwitchRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function JumpLeft2Animation(): void;
declare namespace JumpLeft2Animation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function JumpRight2Animation(): void;
declare namespace JumpRight2Animation {
    var tlLeftHip: {
        joint: string;
        frames: number[];
    };
    var tlLeftKnee: {
        joint: string;
        frames: number[];
    };
    var tlRightHip: {
        joint: string;
        frames: number[];
    };
    var tlRightKnee: {
        joint: string;
        frames: number[];
    };
}
declare function ShootBowLeftAnimation(): void;
declare namespace ShootBowLeftAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ShootBowRightAnimation(): void;
declare namespace ShootBowRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function WaveLeftAnimation(): void;
declare namespace WaveLeftAnimation {
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function WaveRightAnimation(): void;
declare namespace WaveRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
}
declare function SaluteLeftAnimation(): void;
declare namespace SaluteLeftAnimation {
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function SaluteRightAnimation(): void;
declare namespace SaluteRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
}
declare function ChatAnimation(): void;
declare function ChatEndAnimation(): void;
declare function MagicLeftAnimation(): void;
declare namespace MagicLeftAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function MagicRightAnimation(): void;
declare namespace MagicRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function TossLeftAnimation(): void;
declare namespace TossLeftAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare function TossRightAnimation(): void;
declare namespace TossRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
    var tlRightShoulder: {
        joint: string;
        frames: number[];
    };
    var tlRightElbow: {
        joint: string;
        frames: number[];
    };
}
declare const FireworksShoulderFrames: any[], FireworksElbowFrames: (-0.1 | 0.35)[];
declare function FireworksLeftAnimation(): void;
declare namespace FireworksLeftAnimation {
    var tlRightShoulder: {
        joint: string;
        frames: any[];
    };
    var tlRightElbow: {
        joint: string;
        frames: (-0.1 | 0.35)[];
    };
}
declare function FireworksRightAnimation(): void;
declare namespace FireworksRightAnimation {
    var tlLeftShoulder: {
        joint: string;
        frames: number[];
    };
    var tlLeftElbow: {
        joint: string;
        frames: number[];
    };
}
declare var Animations: {};
declare var fireworkeffects: {};
declare class FireworkEffects {
    canvas: any;
    puffTexture: any;
    glowTexture: any;
    unit: number;
    smokeLayer: any;
    sparkLayer: any;
    glowLayer: any;
    smoke: any;
    sparks: any;
    bodyLayer: PIXI.Container<PIXI.ContainerChild>;
    root: PIXI.Container<PIXI.ContainerChild>;
    active: any[];
    fuses: any[];
    free: any[];
    crackles: any[];
    hit: {
        x: number;
        y: number;
        nx: number;
        ny: number;
        fraction: number;
    };
    limit: number;
    reduced: boolean;
    changed: boolean;
    mouth: {
        x: number;
        y: number;
    } | undefined;
    constructor(a: any);
    createLayer(a: any): any;
    attach(): void;
    static random(a: any): () => number;
    static bodyContext(a: any): any;
    ignite /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    launch(a: any, b: any, c: any, d: any, e?: number): boolean;
    acquire /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    throwSpark /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    spawnSparks /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    spawnSmoke /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    burst(a: any): void;
    updateFirework /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    updateFountain /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    updateParticles /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(a?: number): void;
    clear(): void;
}
declare namespace FireworkEffects {
    var FOUNTAIN: number;
    var ARROW: number;
    var SHELL: number;
    var PEONY: number;
    var RING: number;
    var WILLOW: number;
    var CRACKLE: number;
    var PATTERNS: number;
    var MAX_ACTIVE: number;
    var MAX_PARTICLES: number;
    var MAX_PARTICLES_PERFORMANCE: number;
    var GROUND_REACH: number;
    var SHELL_GRAVITY: number;
    var ARROW_LEAN: number;
    var SHELL_LEAN: number;
    var FOUNTAIN_FRAMES: number;
    var FOUNTAIN_FADE: number;
    var contexts: any;
    var PALETTES: number[][];
}
declare var physicsmessage: {}, PhysicsMessage: {
    ADD: number;
    REMOVE: number;
    UPDATE: number;
    UPDATE_OBJECT: number;
    ADDED: number;
    REMOVED: number;
    UPDATED: number;
    START: number;
    STOP: number;
    FASTER: number;
    SLOWER: number;
    RESET: number;
    APPLY: number;
    APPLIED: number;
    SUBMERGE: number;
    SURFACE: number;
    UPDATE_OBJECT_BATCH: number;
    ARROW_PIN: number;
    CORPSE_SEVERED: number;
};
declare var weaponprediction: {};
declare class WeaponPrediction {
    static damageRay /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    static meleeEnd(a: any, b: any, c?: {}): {};
    static origin(a: any, b: any, c?: number): {
        x: number;
        y: any;
    };
    static describe(a: any): any;
    static updateCharge /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): false | null;
    static recordHit /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static sinceHit /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    static drift(a: any, b?: number): number;
    static random(a: any): () => number;
    static recoil /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        x: number;
        y: number;
        ticks: number;
    } | null;
    static pattern(a: any, b: any, c: any, d?: {}): any;
}
declare namespace WeaponPrediction {
    var flakFuse: (a: any, b: any, c?: number) => {
        distance: any;
        speed: any;
        ttl: number;
        armTTL: number;
    };
    var TICK_TIMED: Set<string>;
    var PROJECTILES: Set<string>;
    var CARRY: {
        X75: number;
        FlameThrower: number;
        Sludger: number;
    };
    var CHARGES: {
        Bow: number;
        Sludger: number;
    };
    var DOUBLE_CLICK_MS: number;
    var HIT_MEMORY_TICKS: number;
    var CHARGED_SPEED_LOSS: number;
    var RELEASE_TICKS: number;
    var TICK_RELOADS: Set<string>;
    var THROWABLES: Set<string>;
    var MELEE_REACH: number;
    var CHAINSAW_RAY: {
        reach: number;
        yOffset: number;
    };
    var LINK_GUN_RAY: {
        reach: number;
        yOffset: number;
    };
    var KINDS: Set<string>;
    var FLIGHT_FIELDS: string[];
}
declare var statechange: {}, StateChange: {
    ADD: number;
    Item: {
        RANGE: number;
        EQUIP: number;
        CARRY_PRIMARY: number;
        CARRY_SECONDARY: number;
        CARRY_BELT: number;
        REMOVE_PRIMARY: number;
        REMOVE_SECONDARY: number;
        REMOVE_BELT: number;
        DROP: number;
        USE: number;
        RELOAD: number;
        CARRY_OBJECTIVE: number;
        DROP_OBJECTIVE: number;
        SCORE_OBJECTIVE: number;
        RETURN_OBJECTIVE: number;
        INIT_USE: number;
        GORE: number;
        STOP_USE: number;
        SHOT_RESULT: number;
        FIRE_PREDICTION_READY: number;
        SWITCH_RESULT: number;
    };
    Agent: {
        RANGE: number;
        HEALTH: number;
        ALIVE: number;
        ACTIVE: number;
        JET_START: number;
        JET_STOP: number;
        COMBO: number;
        TELEPORT: number;
        INSERTION: number;
        IDLE: number;
        GOLD: number;
        JET: number;
        MESSAGE: number;
        HOSTILE: number;
        BURN: number;
        BALL_CHARGE: number;
        SLUDGE: number;
        WEB_SLOW: number;
        GRAPPLE: number;
    };
    Model: {
        RANGE: number;
        SPAWN: number;
        KILL: number;
        SCORE: number;
        END: number;
        CLEAR: number;
        LEADER: number;
        TEAM: number;
        EVENT: number;
        ENVIRONMENT: number;
        ENERGY_RADIUS: number;
        END_DB_MATCH: number;
        MESSAGE: number;
        INITIAL: number;
        RESULT: number;
        WAVE: number;
        PAINT_LINE: number;
        PAINT_IMPACT: number;
    };
};
declare var projectilephysics: {};
declare class ProjectilePhysics {
    static fluidDensity /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static spawnRadius(a: any, b?: number): number;
    static safeSpawn /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): {
        x: any;
        y: any;
    };
    static penetrate /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    static integrate /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static ricochet /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
}
declare namespace ProjectilePhysics {
    var MIN_RADIUS: number;
    var MARGIN: number;
    var EPSILON: number;
}
declare var deaglegesture: {};
declare class DeagleGesture {
    id: any;
    started: any;
    updated: any;
    gestureLeft: boolean;
    angles: {};
    shots: {}[];
    constructor(a: any, b?: any);
    getHoldingAnimation(a: any): any;
    getShot /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): null;
}
declare var gamemodes: {}, GAME_MODES: {
    PAINTBALL: string;
    DEATHMATCH: string;
    TEAM_DEATHMATCH: string;
    CAPTURE_THE_FLAG: string;
    DODGEBALL: string;
    TRAINING: string;
    ZOMBIE_SURVIVAL: string;
    ONE_V_ONE: string;
    TOURNAMENT: string;
};
declare var physicsreplay: {};
declare class PhysicsReplay {
    source: any;
    world: PhysicsWorld;
    terrain: Map<any, any>;
    owners: Map<any, any>;
    bodies: Map<any, any>;
    reserved: any[];
    reservedBody: any;
    gravity: {
        x: number;
        y: number;
    };
    velocity: {
        x: number;
        y: number;
    };
    state: {};
    loaded: PhysicsBounds;
    reach: PhysicsBounds;
    obstacles: any[];
    visit: (b: any) => boolean;
    body: any;
    constructor(a: any);
    reserveId(): void;
    copyTerrain(a: any): void;
    pruneTerrain(): void;
    copyBody(a: any): any;
    prepareStep /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    advance(a: any, b: any, c: any, d: any, e: any, f?: any): boolean;
    destroy(): void;
}
declare namespace PhysicsReplay {
    var SOLID: number;
    var MAX_TERRAIN: number;
    var PLACEHOLDER: {
        radius: number;
    };
    var TERRAIN_MARGIN: number;
}
declare var sludgeflow: {};
declare class SludgeFlow {
    static configure /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static prepare(a: any): any;
    static solve /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
}
declare var matchmanifold: {};
declare class MatchManifold {
    world: any;
    b: any;
    transform: any;
    p: any;
    q: any;
    cache: any;
    px: number | undefined;
    py: number | undefined;
    cos: number | undefined;
    sin: number | undefined;
    best: any;
    skin: any;
    static local(): {
        m_type: number;
        m_pointCount: number;
        m_localPoint: PhysicsVector;
        m_localPlaneNormal: PhysicsVector;
        m_points: {
            m_localPoint: PhysicsVector;
            m_id: {
                key: number;
            };
        }[];
    };
    static worldPoints(): {
        m_normal: PhysicsVector;
        m_points: PhysicsVector[];
    };
    static copy /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static project /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    constructor(a: any, b?: any);
    prepare(a: any): void;
    read(a: any): void;
    evaluate(a: any): void;
    evaluateAt(a: any, b: any, c: any, d: any, e: any, f?: any): void;
    enqueue /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    static reach(a: any): any;
    geometry(a: any): any;
    collide /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    destroy(): void;
}
declare var damagevolumeindex: {};
declare class DamageVolumeIndex {
    cellSize: number;
    rows: Map<any, any>;
    entries: any[];
    dirtyEntries: any[];
    queryId: number;
    sweepHits: any[];
    sweepHitPool: any[];
    historySnapshots: any[];
    historicalVolume: {
        worldCenter: {
            x: number;
            y: number;
        };
        worldCenterX: number;
        worldCenterY: number;
        cos: number;
        sin: number;
        halfWidth: number;
        halfHeight: number;
        skinRadius: number;
    };
    boundAABBEntry: (a: any) => void;
    boundSweepEntry: (a: any) => void;
    boundBufferedSweepReport: (b: any, c?: any, d?: any, e?: any) => void;
    motionStartPose: {};
    motionEndPose: {};
    priorPublishedPose: {};
    bufferedNextPose: {};
    bufferedBoundaryPose: {};
    motionStartVolume: {};
    motionEndVolume: {};
    motionRayStart: {
        x: number;
        y: number;
    };
    motionRayEnd: {
        x: number;
        y: number;
    };
    motionSplitPoint: {
        x: number;
        y: number;
    };
    viewTolerance: number;
    viewShiftY: number;
    viewShiftX: number;
    boundMotionSegmentReport: (b: any, c?: any, d?: any, e?: any) => any;
    latestHistoryTick: any;
    motionReport: any;
    motionFractionOffset: any;
    motionFractionScale: any;
    rayDX: number | undefined;
    rayDY: any;
    raySideTolerance: number | undefined;
    rayInverseX: number | undefined;
    rayInverseY: number | undefined;
    activeRayIgnoredGroup: any;
    activeRayP1: any;
    activeRayP2: any;
    activeRayReport: any;
    activeRayFraction: any;
    activeRayIncludeStartOverlap: boolean | undefined;
    activeAABBLowerX: any;
    activeAABBLowerY: any;
    activeAABBUpperX: any;
    activeAABBUpperY: any;
    activeAABBReport: any;
    activeSweepFixture: any;
    activeSweepP1: any;
    activeSweepP2: any;
    activeSweepRadius: any;
    activeSweepLowerX: any;
    activeSweepLowerY: number | undefined;
    activeSweepUpperX: any;
    activeSweepUpperY: any;
    constructor(a?: number);
    clear(): void;
    add(a: any): void;
    remove(a: any): void;
    markDirty(a: any): void;
    markAllDirty(): void;
    synchronize(): void;
    synchronizeEntry(a: any): void;
    synchronizePoseDefinition /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    ensureHistorySnapshotCapacity /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    captureHistory(a: any): void;
    updateHistoryVelocity /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    markBlastProjection /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    markPublished(a: any, b: any, c?: any, d?: number): void;
    getPublishedSource /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    hasPublishedPose /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    findPublishedTick(a: any, b: any, c?: any): any;
    sampleBufferedPose(a: any, b: any, c: any, d: any, e?: any): boolean;
    sampleBufferedPoseAt(a: any, b: any, c: any, d: any, e?: boolean, f?: any, g?: boolean): boolean;
    setViewShift /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    missesBoundedView /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] @param {any} [l] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any, l?: any): boolean;
    raycastBufferedMotion(a: any, b: any, c: any, d: any, e: any, f: any, g?: number, h?: any): boolean;
    raycastBufferedBoundary /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] @param {any} [l] @param {any} [m] @param {any} [n] @param {any} [p] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any, l?: any, m?: any, n?: any, p?: any): void;
    sampleProjectedPose(a: any, b: any, c: any, d: any, e: any, f?: any, g?: any, h?: number): boolean;
    sampleProjectedPoseAt(a: any, b: any, c: any, d: any, e: any, f?: any, g?: any): boolean;
    advanceProjection /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    readPublishedPose(a: any, b: any, c: any, d?: any): boolean;
    static projectionAcceleration(a: any, b: any, c: any, d?: number): number;
    static projectedOffset /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): number;
    static projectedTicks /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
    raycastProjectedMotion(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h?: any, k?: number, l?: any, m?: number, n?: any): boolean;
    static shapesOverlap /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    static querySweepCandidates /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static approachesTerrain /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static sweepBodyFraction(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k: any, l?: any, m?: {
        sweep: null;
    }): number;
    static sweepBodySlide(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k?: {
        sweep: null;
    }): any;
    sampleHistoricalPose /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    raycastMotion(a: any, b: any, c: any, d: any, e: any, f?: number): any;
    raycastMotionSegment(a: any, b: any, c: any, d: any, e: any, f?: number): boolean;
    raycastMotionEntry(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h: any, k?: number, l?: boolean): void;
    setHistoricalRoot /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static sampleVolume /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static motionIntersection /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): number | null;
    static recordPresentedPose /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static samplePresentedMotion /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    isInPresentedPassage(a: any, b: any, c: any, d?: number): boolean;
    raycastPresentedLeg /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] @param {any} [l] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any, l?: any): void;
    raycastPresentedMotion(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h?: number): void;
    static resolvePresentedMotion(a: any): void;
    static presentedRadius(a: any): any;
    raycastPresented(a: any, b: any, c: any, d?: number, e?: any, f?: number, g?: number): number;
    raycastHistorical(a: any, b: any, c: any, d: any, e: any, f?: number): boolean;
    static raycastHistoricalVolume /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): null;
    removeFromCells(a: any): void;
    visitCell /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    forEachRayCandidate /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    raycast(a: any, b: any, c: any, d?: number, e?: boolean, f?: any): any;
    raycastEntry(a: any): void;
    forEachAABBCandidate /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    queryAABB /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    queryAABBEntry(a: any): void;
    querySweptCircle(a: any, b: any, c: any, d: any, e?: number, f?: any, g?: any, h?: number, k?: number, l?: number, m?: any, n?: number): any[];
    querySweptCircleEntry(a: any): void;
    addSweepHit /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static compareSweepHits /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    static shouldCollide /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static raycastVolume(a: any, b: any, c: any, d?: number): boolean;
    static raycastVolumeLocal /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): boolean;
    static pointInVolume /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static segmentIntersectsAABB(a: any, b: any, c: any, d: any, e: any, f: any, g?: number): boolean;
    static rayIntersectsBounds /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any): boolean;
    static toVolumeLocal /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): null;
    static circleOverlapsVolume /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    static sweepCircleVolume /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): number | null;

    static shapeSweep: ShapeSweep;}
declare namespace DamageVolumeIndex {
    var LocalPoint: {
        x: number;
        y: number;
    };
    var LocalStart: {
        x: number;
        y: number;
    };
    var LocalEnd: {
        x: number;
        y: number;
    };
    var RAY_EPSILON: number;
    var SWEEP_EPSILON: number;
    var SERVER_TICK_MS: number;
    var HISTORY_TICKS: number;
    var MAX_SWEEP_DISTANCE: number;
    var MAX_VIEW_BUFFER_TICKS: number;
    var HISTORY_POSE_STRIDE: number;
    var POSE_VOLUME_STRIDE: number;
    var INITIAL_HISTORY_CAPACITY: number;
    var MAX_PROJECTION_TICKS: number;
    var MAX_PROJECTION_ACCELERATION: number;
    var MAX_ACCELERATION_GAP_TICKS: number;
    var PROJECTION_RUN_SPEED: number;
    var BLAST_PROJECTION_TICKS: number;
    var BLAST_PROJECTION_WINDOW: number;
    var VIEW_TOLERANCE: number;
    var BUFFERED_REMOTE_VIEW: number;
    var SweepCache: {
        sweep: null;
    };
    var MAX_SLIDE_SURFACES: number;
    var HistoricalPoint: {
        x: number;
        y: number;
    };
    var HistoricalNormal: {
        x: number;
        y: number;
    };
    var HistoricalRoot: {
        x: number;
        y: number;
    };
}
declare var physicsworker: {};
declare const BodyType: Readonly<{
    STATIC: 0;
    KINEMATIC: 1;
    DYNAMIC: 2;
    PARTICLE: 3;
}>;
declare class PhysicsWorker {
    corpseContactManifold: any;
    _expSet: Set<any>;
    count: number;
    onMessage: any;
    timeWarp: number;
    deltatime: number;
    world: any;
    boundExplosionQueryResult: (a: any) => boolean;
    boundParticleQueryResult: (a: any) => boolean;
    destructionListener: {
        SayGoodbyeJoint: (a: any) => void;
        SayGoodbyeFixture(): void;
    };
    beginManifold: any;
    particleSweepPosition: any;
    contactListener: {
        BeginContact: (a: any) => void;
        EndContact: (a: any) => void;
        PreSolve: (a: any) => void;
        PostSolve(): void;
    };
    bodyFactory: any;
    MsgMap: (() => void)[];
    packedUpdateBatch: {
        count: number;
        stride: number;
        ids: any[];
        values: Float64Array<ArrayBuffer>;
        kinds: Uint8Array<ArrayBuffer>;
        animations: any[];
        contacts: any[];
    } | undefined;
    packedUpdateMessage: {
        type: number;
        data: {
            count: number;
            stride: number;
            ids: any[];
            values: Float64Array<ArrayBuffer>;
            kinds: Uint8Array<ArrayBuffer>;
            animations: any[];
            contacts: any[];
        };
    } | undefined;
    contactValidationDirty: boolean | undefined;
    activeDamageRayCallback: any;
    remotePresentationSweep: {
        sweep: null;
    } | {
        sweep: null;
    } | {
        sweep: null;
    } | {
        sweep: null;
    } | {
        sweep: null;
    } | undefined;
    remotePathQuery: {
        pose: PhysicsTransform;
        bounds: PhysicsBounds;
        part: PhysicsBounds;
        input: {
            sweepA: {
                c0: PhysicsVector;
                c: PhysicsVector;
            };
        };
        tangentTolerance: number;
        occupied: boolean;
        visit: (c: any) => boolean;
    } | undefined;
    projectionQuery: {
        bounds: PhysicsBounds;
        body: null;
        occupied: boolean;
        visit: (p: any) => boolean;
    } | undefined;
    motionStep: any;
    motions: Map<any, any> | undefined;
    replay: PhysicsReplay | null | undefined;
    replayState: {} | undefined;
    networkProjectionManifold: any;
    steeredVelocity: {
        x: number;
        y: number;
    } | undefined;
    localInteractionQueue: any[] | undefined;
    localInteractions: Map<any, any> | undefined;
    hasAccelerators: boolean | undefined;
    containsFluid: boolean | undefined;
    kinematicSupportManifold: any;
    kinematicCorrectionPass: any;
    kinematicStep: any;
    kinematicSteerUpdate: {
        u: number;
        v: number;
    } | undefined;
    kinematicSteerVelocity: any;
    feetTerrainPoint: {
        x: number;
        y: number;
    } | undefined;
    slideDustManifold: any;
    blastSupportPlayerPose: any;
    blastSupportTerrainPose: any;
    proneExitQuery: {
        p1: any;
        p2: any;
        blocked: boolean;
        closestOnly: boolean;
        rayMaskBits: number;
        ReportFixture(d: any): -1 | 0;
    } | undefined;
    particleSweepStart: any;
    particleWaterProbe: any;
    dynamicIndex: {
        source: any;
        keys: any[];
        slots: Map<any, any>;
        holes: number;
        sync(a: any): /*elided*/ any;
        append(a: any): void;
        set(a: any, b?: any): void;
        delete(a: any, b?: any): void;
        at(a: any): any;
        compact(): void;
    } | undefined;
    ballChargeImpacts: any[] | undefined;
    ballChargeStep: any;
    hasSubmerged: {} | undefined;
    hasSurfaced: {} | undefined;
    solved: {} | undefined;
    damageVolumeIndex: DamageVolumeIndex | undefined;
    boundDamageRayReport: ((a: any, b?: any, c?: any, d?: any) => any) | undefined;
    continuous: {} | undefined;
    contact: {} | undefined;
    fluids: {} | undefined;
    particlesAdded: {} | undefined;
    submerged: {} | undefined;
    dynamics: {} | undefined;
    kinematics: {} | undefined;
    particles: {} | undefined;
    entities: {} | undefined;
    anchors: any;
    anchorJoints: any;
    joints: any;
    forcesApplied: any[] | undefined;
    expList: any[] | undefined;
    corpseCuts: Set<any> | undefined;
    debugValidateContacts: boolean | undefined;
    static get geometry(): any;
    createWorld(): any;
    static contactPoints(): any;
    static getTmpVec2(a?: number, b?: number): any;
    static configureOwnerCollision /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    markOwnerCollisionBounce(a: any): void;
    static isFiniteNumber(a: any): boolean;
    static isFiniteVec2(a: any): boolean;
    static holdsFuse(a: any): any;
    static isStaticProjectileTerrain(a: any): boolean;
    static getRayFraction /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number | null;
    static clampNumber(a: any, b: any, c?: number): number;
    static sanitizeVec2 /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        x: any;
        y: any;
    };
    static sanitizeBodyVelocity /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static getExplosionDeathVelocity(a: any): {
        x: any;
        y: any;
    };
    static applyBlastSpin(a: any, b: any, c?: any): void;
    static getDeathMomentumImpactPoint /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        x: any;
        y: any;
    } | null;
    static selectDeathMomentumBodies(a: any, b: any, c?: number): any;
    static createRecord /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        body: any;
        ref: null;
        actor: undefined;
        facing: undefined;
        active: undefined;
        proceduralRig: undefined;
        poseDeferred: undefined;
        ragdoll: undefined;
        animating: undefined;
        animate: undefined;
        pointer: undefined;
        newAnims: undefined;
        damageHitboxes: undefined;
        prone: undefined;
        proneAngle: undefined;
        proneInLeft: undefined;
        proneInRight: undefined;
        proneFacingLeft: undefined;
        proneEndStartAngle: undefined;
        proneEndFrame: undefined;
        flipping: undefined;
        flipAngle: undefined;
        flipDir: undefined;
        flipFacingLeft: undefined;
        simplifiedHitboxState: undefined;
        simplifiedProneFacingLeft: undefined;
        _ragdollScratch: undefined;
        bowTensionStarted: undefined;
        networkAnimated: undefined;
        networkMotion: undefined;
        restPosePending: undefined;
        directPresentation: undefined;
        ignoreExp: undefined;
        local: undefined;
        ttl: undefined;
        slave: undefined;
        connected: undefined;
        gRatio: undefined;
        gScale: undefined;
        gOffset: undefined;
        suicide: undefined;
        deathStartedAt: undefined;
        electricDeath: undefined;
        fireDeath: undefined;
        deathFlail: undefined;
        corpseAnimationSkipped: undefined;
        corpseReaction: undefined;
        arrowDeathPin: undefined;
        kinematicCorrectionPass: undefined;
        matchFrozenBodies: undefined;
        corpseSludgeAt: undefined;
        corpseSludgeGravity: undefined;
        deathFlailPhase: undefined;
        deathFlailEndsAt: undefined;
        deathFlailStrength: undefined;
        deathFlailDamping: undefined;
        blastSpinAt: undefined;
        arrowDeathMotion: undefined;
        arrowPinned: undefined;
        ragdollFollowX: undefined;
        ragdollFollowY: undefined;
        networkSteering: undefined;
        networkTarget: undefined;
        kinematicSteer: undefined;
        kinematicAnimation: undefined;
        smooth: undefined;
        density: undefined;
        _ragdollDetailSkipCount: undefined;
    };
    static clearRagdollAnimationState(a: any): void;
    static enableDeadRagdollSleeping(a: any): void;
    static flailDeadRagdoll /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static releaseDeathFlail(a: any): void;
    static isRagdollAwake(a: any): boolean;
    isCorpseDistant /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    updateDistantCorpse(a: any): void;
    unparkCorpse(a: any): void;
    static releaseElectricDeathLimits(a: any): void;
    static settleFlailingRagdoll(a: any): void;
    static corpseReactionKind(a: any): "drag" | "leftelbowjoint" | "leftkneejoint" | "rightelbowjoint" | "rightkneejoint" | "run" | null;
    static releaseCorpseReaction(a: any): void;
    static refreshCorpseReaction(a: any): void;
    static startCorpseReaction(a: any): void;
    static driveCorpseJoint(a: any, b: any, c: any, d: any, e?: number, f?: number): void;
    static aimCorpseBody(a: any, b: any, c: any, d: any, e: any, f?: number): void;
    static reachCorpseArm(a: any, b: any, c: any, d: any, e: any, f?: number): void;
    hasCorpseGroundContact(a: any): boolean;
    getCorpseSupport(a: any, b?: boolean): any;
    liftCorpseFromSupport /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    animateCorpseReaction(a: any): void;
    constructor(a: any);
    pushMessage(a: any): void;
    getBody(a: any): any;
    static shortestAngleDelta /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    initializePackedUpdateBatch(a?: number): void;
    growPackedUpdateBatch(): void;
    queuePackedUpdate /** @param {any} a @param {any} b @param {any} c @param {any} d @param {any} e @param {any} f @param {any} [q] @param {any} [r] */(a: any, b: any, c: any, d: any, e: any, f: any, g?: number, h?: number, k?: number, l?: number, m?: number, n?: number, p?: number, q?: any, r?: any): void;
    queuePackedContacts /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    flushPackedUpdates(): void;
    unlinkContactNode /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    destroyContact(a: any): any;
    contactHasInvalidFixture(a: any): boolean;
    scrubInvalidContacts(): void;
    validateContactsBeforeStep(): void;
    scrubBodyContacts(a: any): void;
    destroyBody(a: any): void;
    queryActorDamage(a: any, b: any, c: any, d?: any, e?: number): void;
    clearExitedParticlePassage(a: any, b: any, c?: any): void;
    isInParticlePassage(a: any, b: any, c?: any, d?: number): boolean;
    raycastBullet /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): false | {
        body: any;
        p: any;
        c: any;
        normal: any;
        frac: any;
    };
    sweepActorHits /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    raycastBulletHits(a: any, b: any, c: any, d?: boolean, e?: any, f?: number): any;
    raycast(a: any, b: any, c: any, d?: boolean, e?: boolean): false | {
        p: any;
        c: any;
        normal: any;
        id: any;
    };
    clipRemotePresentation(a: any, b: any, c: any, d: any, e: any, f: any, g?: any): number;
    slideRemotePresentation /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    static createRemotePathQuery(): {
        pose: PhysicsTransform;
        bounds: PhysicsBounds;
        part: PhysicsBounds;
        input: {
            sweepA: {
                c0: PhysicsVector;
                c: PhysicsVector;
            };
        };
        tangentTolerance: number;
        occupied: boolean;
        visit: (c: any) => boolean;
    };
    remotePathClear /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): boolean;
    projectionClear /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): boolean;
    recordMotions(): void;
    static writeMotion /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): void;
    trackMotion(a: any): any;
    static matchesMotion /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    replayMotion /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): any;
    projectNetworkObjectUpdate(a: any, b: any, c: any, d?: number): boolean;
    isLocalInteractionBody(a: any, b?: any): boolean;
    recordLocalInteractions /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    trackLocalInteraction /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    reconcileLocalInteraction /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    applyLocalRayImpulse(a: any, b: any, c: any, d: any, e?: boolean): boolean;
    detachRagdollJoint /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    severCorpseLimb(a: any, b?: boolean): boolean;
    explosion(a: any, b: any, c?: boolean): any[];
    resetSimulation(): void;
    onDestroyJoint(a: any): void;
    createAnchorJoint(a: any): void;
    connectBodies(a: any): void;
    disconnectBodies(a: any): void;
    static positionCarriedObjective(a: any, b: any, c: any, d: any, e: any, f?: number): void;
    static setObjectiveGravityScale /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static setSludgedLimbGravity /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static floatSludgedLimb(a: any): void;
    static limitFlagVelocity(a: any, b?: number): void;
    add(a: any): void;
    registerKinematicAnimation /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    setActorsFrozen(a: any): void;
    update(a: any, b?: boolean): void;
    updateFacing /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    hasPlayerCeilingTerrainContact(a: any): boolean;
    getPlayerKinematicSupport(a: any): any;
    getPlayerMovingSupport /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    reconcileMovingRiders /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    updateKinematicTarget /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    steerKinematicTargets(): void;
    static translateRiderBody /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    getPlayerProneSlope(a: any): any;
    hasPlayerFeetTerrainContact(a: any, b?: boolean): boolean;
    getPlayerTerrainContactPoints(a: any, b: any, c?: boolean): number;
    hasBlastReplaySupport /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    replayPlayerBlastStep /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    hasPlayerMovementContact(a: any): boolean;
    isPlayerProneExitBlocked /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    predictAcceleratorContact /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateLocalContinuousForce(a: any): void;
    destroyRagdoll(a: any): void;
    despawnRagdoll(a: any): void;
    remove(a: any, b: any, c?: boolean): void;
    limitParticleWaterRange /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    submergeParticle /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    surfaceParticle /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onBoundParticleQueryResult(a: any): boolean;
    tickHeldFuse /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateParticles(a: any): void;
    emitParticleSurface /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    launchArrowDeathPart /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    prepareArrowDeathPin /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    emitArrowPinFlight /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateArrowDeathPin(a: any): void;
    pinArrowCorpse /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    onExplosionQueryResult(a: any): boolean;
    getDynamicIndex(): {
        source: any;
        keys: any[];
        slots: Map<any, any>;
        holes: number;
        sync(a: any): /*elided*/ any;
        append(a: any): void;
        set(a: any, b?: any): void;
        delete(a: any, b?: any): void;
        at(a: any): any;
        compact(): void;
    };
    simulate(a: any): void;
    applyMovementForce /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    applyForce /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    applyTorque /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    clearForces(): void;
    submerge /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static shiftRagdoll /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    removeFluid(a: any): void;
    surface /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    beginContact(a: any): void;
    passesThroughActor(a: any): boolean;
    preSolve(a: any): void;
    updatePlayerLinearDamping(a: any): void;
    getPlayerDryLinearDamping /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    preparePlayerTerrainContacts(): void;
    refreshRemotePose(a: any, b?: boolean): boolean;
    finishLocalRagdollFollow(a: any): void;
    endContact(a: any): void;
    _buildContactFeedback /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    _clearState(): void;

    static _riderTranslationVec: any;
    static MatchWorld: any;}
declare namespace PhysicsWorker {
    var BlastSupportSlop: number;
    var PlayerDampingStartSpeed: number;
    var PlayerDampingSpeedScale: number;
    var _vec2Pool: any[];
    var _vec2PoolIdx: number;
    var MaxExplosionImpulse: number;
    var MaxExplosionVelocity: number;
    var MaxRagdollDeathVelocity: number;
    var MaxNetworkVelocity: number;
    var MaxRagdollAngularVelocity: number;
    var MaxBlastSpin: number;
    var BlastSpinDamping: number;
    var MaxNetworkAngularVelocity: number;
    var DeathMomentumFallbackDistance: number;
    var RAY_EPSILON: number;
    var RAY_EPSILON_SQUARED: number;
    var KinematicAnimationSyncDistance: number;
    var KinematicAnimationSyncAngle: number;
    var KinematicAnimationStopSpeed: number;
    var KinematicSteerGain: number;
    var KinematicSteerMaxTicks: number;
    var NetworkMotionFields: string[];
    var MaxNetworkProjectionTicks: number;
    var MotionHistorySteps: number;
    var MotionTrackingSteps: number;
    var MotionPositionTolerance: number;
    var MotionAngleTolerance: number;
    var MotionVelocityTolerance: number;
    var LocalInteractionHistoryTicks: number;
    var LocalInteractionMaxBodies: number;
    var LocalInteractionMaxPendingTicks: number;
    var LocalInteractionPositionTolerance: number;
    var LocalInteractionAngleTolerance: number;
    var LocalInteractionVelocityTolerance: number;
    var LocalInteractionSweepDistance: number;
    var LocalInteractionVelocityPhase: number;
    var ExplosionQueryIgnore: number;
    var ExplosionRayCallbackInst: ExplosionRayCallback;
    var RaycastCallbackInst: RaycastCallback;
    var RaycastBulletCallbackInst: RaycastBulletCallback;
    var RaycastBulletCollectCallbackInst: RaycastBulletCollectCallback;
    var ActiveQueryParticle: any;
    var TimeDelta: number;
    var FUSE_HOLD_TICKS: number;
    var CorpseSides: string[];
    var CorpseParkMargin: number;
    var CorpseWakeMargin: number;
    var ElectricDeathPose: number[];
    var CorpseTorsoParts: string[];
    var CorpseSupportParts: string[];
    var RagdollShift: {
        x: number;
        y: number;
    };
    var PassThroughActorCategories: number;
    var PACKED_UPDATE_STRIDE: number;
    var PACKED_UPDATE_TRANSFORM: number;
    var PACKED_UPDATE_CONTACTS: number;
    var Contact: {
        PRE: number;
        CON: number;
        PST: number;
    };
    var EntityIndex: {
        new (): {
            source: any;
            keys: any[];
            slots: Map<any, any>;
            holes: number;
            sync(a: any): /*elided*/ any;
            append(a: any): void;
            set(a: any, b?: any): void;
            delete(a: any, b?: any): void;
            at(a: any): any;
            compact(): void;
        };
    };
}
declare class ExplosionRayCallback {
    staticOnly: boolean;
    closestOnly: boolean;
    rayMaskBits: number;
    fix: any;
    frac: number;
    pt: any;
    body: any;
    passBarriers: any;
    constructor(a: any, b?: any);
    Set /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): this;
    ReportFixture /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): -1 | 0;
}
declare class RaycastCallback {
    closestOnly: boolean;
    rayMaskBits: number;
    fix: any;
    frac: number;
    pt: any;
    origin: any;
    passThroughLocal: boolean;
    localHits: Map<any, any>;
    localHitPool: any[];
    normal: any;
    constructor(a: any, b?: any);
    Set(a: any, b: any, c?: boolean): this;
    ReportFixture /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): -1 | null;
}
declare namespace RaycastCallback {
    var Passable: number;
}
declare class RaycastBulletCallback {
    closestOnly: boolean;
    rayMaskBits: number;
    fix: any;
    frac: number;
    pt: any;
    origin: any;
    normal: any;
    constructor(a: any, b?: any);
    Set /** @param {any} a @param {any} [b] */(a: any, b?: any): this;
    ReportFixture /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): -1 | null;
}
declare namespace RaycastBulletCallback {
    var Passable: number;
}
declare class RaycastBulletCollectCallback {
    origin: any;
    hits: any[];
    hitPool: any[];
    checkEmptyRay: boolean;
    borrowHit: boolean;
    rayMaskBits: number;
    constructor(a: any);
    Set(a: any): this;
    ReportFixture /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): -1 | 1;
    GetHits(): any[];
}
declare var weaponpredictioncontroller: {};
declare class WeaponPredictionController {
    manager: any;
    weapons: Map<any, any>;
    shots: Map<any, any>;
    switches: WeaponSwitchPrediction;
    recoil: any;
    reloadHeld: boolean;
    triggerHeld: boolean;
    held: boolean;
    histories: any[];
    flights: any[];
    steering: Float64Array<ArrayBuffer>;
    sweep: {
        closestOnly: boolean;
        borrowHit: boolean;
        rayMaskBits: number;
        hit: boolean;
        ReportFixture(b: any): -1 | 0;
    };
    from: {
        x: number;
        y: number;
    };
    to: {
        x: number;
        y: number;
    };
    particle: {
        ref: null;
        body: {
            pos: {
                x: number;
                y: number;
            };
            vel: {
                x: number;
                y: number;
            };
        };
    };
    terrainRay: {
        closestOnly: boolean;
        borrowHit: boolean;
        rayMaskBits: number;
        p: null;
        gi: number;
        point: {
            x: number;
            y: number;
        };
        normal: {
            x: number;
            y: number;
        };
        ReportFixture(b: any, c?: any, d?: any, e?: any): -1 | null;
    };
    spawnRaycast: (b: any, c?: any) => {
        closestOnly: boolean;
        borrowHit: boolean;
        rayMaskBits: number;
        p: null;
        gi: number;
        point: {
            x: number;
            y: number;
        };
        normal: {
            x: number;
            y: number;
        };
        ReportFixture(b: any, c?: any, d?: any, e?: any): -1 | null;
    };
    fluidQuery: (b: any) => boolean;
    pendingFirePredictionSeq: any;
    lastHitAt: number | undefined;
    hitTicks: any[] | undefined;
    switchFireSupported: boolean | undefined;
    triggerAt: number | undefined;
    triggerTick: any;
    serverFire: boolean | undefined;
    throwCharge: any;
    flightState: {} | undefined;
    steeringInput: {
        x: number;
        y: number;
        held: boolean;
    } | undefined;
    localContactRay: {
        p1: {};
        p2: {};
    } | undefined;
    strikePellet: any;
    gesture: DeagleGesture | null | undefined;
    gesturePlayer: {
        constructor: {
            FACING_LEFT: boolean;
        };
        p: {};
    } | undefined;
    gestureSlope: (() => any) | undefined;
    gestureBody: any;
    queryFluids: any;
    hitMotionTime: any;
    stepBegun: boolean | undefined;
    replayingFlight: boolean | undefined;
    hitDiagnostics: {
        records: {}[];
        next: number;
        count: number;
    } | undefined;
    constructor(a: any);
    acceptState(a: any): void;
    static createWeapon(a: any): {
        next: number;
        nextTick: number;
        used: boolean;
        lastShotTick: undefined;
        spec: any;
        lastPressTime: number;
        tensionStarted: null;
        releaseTension: null;
    };
    presentTrigger /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    updateCharge /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    finishReload /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    presentReload /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    prepare(a: any, b: number | undefined, c: any, d?: any): any;
    burstGuidedMissile(a: any): void;
    acceptThrowState(a: any): void;
    updateThrow(a: any, b: any, c: any, d: any, e?: number, f?: boolean): void;
    fireThrow /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    addPredictedRigid(a: any): void;
    releaseHistory(a: any): void;
    recordThrowMotion /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    recordMotion /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    correctFlight(a: any, b: any, c: any, d: any, { x: e, y: f, vx: g, vy: h, r: k, w: l }: {
        r: any;
        vx: any;
        vy: any;
        w: any;
        x: any;
        y: any;
    }): number;
    reconcileFlight(a: any, b: any, c: any, d?: boolean): boolean;
    recordFlights(): void;
    sweepProvisionalActors /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    steeringAt(a: any): any;
    recordSteering /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    reconcileThrow /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): null;
    projectParticleUpdate /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
    hasBashTarget(a: any): boolean;
    findBashTarget(a: any): boolean;
    isBashTarget /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    isCrouched(a: any): any;
    weaponPose /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        x: number;
        y: number;
        aimX: number | undefined;
        aimY: number | undefined;
        facing: null;
        roll: any;
        vx: any;
        vy: any;
        cr: any;
        pr: any;
        fl: boolean;
        grounded: boolean;
        moving: boolean;
        slope: any;
    };
    contactRay /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        p1: {};
        p2: {};
    };
    fire /** @param {any} a @param {any} b @param {any} c @param {any} d @param {any} [f] */(a: any, b: any, c: any, d: any, e?: number, f?: any): void;
    sampleGesture /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    applyRecoil(a: any, b?: any): void;
    hasPredictedTimedRecoil /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    flightStep(): number;
    advance(a: any, b: any, c?: number, d?: any, e?: boolean, f?: any, g?: boolean): boolean;
    clearExitedPassages(a: any, b: any, c: any, d?: number): void;
    beginStep(a: any): void;
    prepareHitMotion(): void;
    step(a?: number): void;
    updateVisual(a: any): void;
    present(a: any): void;
    reconcile(a: any, b?: boolean): {
        finished: boolean;
    } | null;
    stopExplosive /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    completeHandoff /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): null;
    presentStrike(a: any, b: any, c: any, d: any, e?: boolean): void;
    removeVisual(a: any, b?: boolean, c?: any): void;
    finish(a: any): any;
    enableHitDiagnostics(a?: number): {
        records: {}[];
        next: number;
        count: number;
    };
    traceHit(a: any, b: any, c: any, d: any, e?: number): void;
    static compareHitDiagnostics /** @param {any} a @param {any} [b] */(a: any, b?: any): (e: any) => Map<any, any>;
    resetSwitchFire(): void;
    clear(a?: boolean): void;

    static gestureIds: any;}
declare namespace WeaponPredictionController {
    var MaxFlightProjectionTicks: number;
    var STOP_AT_ACTORS: number;
    var RigidKinds: Set<string>;
    var SteeringTicks: number;
    var TouchingResidual: number;
    var ParticleMotionFields: string[];
    var BASH_RETRY_DELAY: number;
}
declare class WeaponSwitchPrediction {
    controller: any;
    supported: boolean;
    authority: any;
    local: any;
    pending: any[] | undefined;
    active: {
        seq: any;
        tick: null;
        swapped: boolean;
        ended: boolean;
        turned: boolean;
        left: any;
    } | null | undefined;
    ownsPose: boolean | undefined;
    constructor(a: any);
    reset(): void;
    get diverged(): boolean;
    isSwitching(): boolean;
    predict /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    advance /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    pose(a: any): string | null | undefined;
    acceptState /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    holder(a: any): any;
    bindEquipped(a: any): void;
    acceptResult /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    abandon(a?: number): void;
    exchange /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    syncLocal(a: any): void;
    show /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    present(a: any): void;
    describe /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    holster /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    draw /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    release(a: any): void;
    setReloading /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    createWeapon /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        next: number;
        nextTick: number;
        used: boolean;
        lastShotTick: undefined;
        spec: any;
        lastPressTime: number;
        tensionStarted: null;
        releaseTension: null;
    };
    adopt /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    refundShot /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    countShot /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    refresh /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace WeaponSwitchPrediction {
    var TICKS: number;
    var SWAP_TICK: number;
    var REMAINING_MS: number;
    var ANSWER_TICKS: number;
    var AMMO_FIELDS: string[];
    var WEAPON_STATES: Set<number>;
}
declare var remotehittimeline: {};
declare class RemoteHitTimeline {
    samples: {}[];
    next: number;
    count: number;
    pose: {};
    presented: {};
    recovering: boolean | undefined;
    recoveryX: any;
    recoveryY: any;
    recoveryTick: any;
    correctionX: number | undefined;
    correctionY: number | undefined;
    correctionTime: number | null | undefined;
    extrapolated: any;
    constructor();
    record(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h?: boolean, k?: boolean, l?: number): {} | null | undefined;
    newest(a?: number): {} | null;
    sample(a: any, b?: number, c?: {}, d?: boolean, e?: boolean): {} | null;
    samplePredicted(a: any, b?: number, c?: number, d?: {}, e?: number): {} | null;
    samplePresented /** @param {any} a @param {any} [b] */(a: any, b?: any): {} | null;
    resetPresentation(): void;
    clear(): void;
}
declare namespace RemoteHitTimeline {
    var MAX_EXTRAPOLATION_TICKS: number;
    var MAX_EXTRAPOLATION_DISTANCE: number;
    var MAX_DELIVERY_EXTRAPOLATION_TICKS: number;
    var MAX_PROJECTION_TICKS: number;
    var MAX_COAST_TICKS: number;
    var MAX_VIEW_BUFFER_TICKS: number;
    export { RemoteSnapshotClock as Clock };
}
declare class RemoteSnapshotClock {
    offset: number;
    delay: number;
    cadence: number;
    offsetSamples: Float64Array<ArrayBuffer>;
    snapshotTicks: Float64Array<ArrayBuffer>;
    offsetTimes: Float64Array<ArrayBuffer>;
    transitSamples: Float64Array<ArrayBuffer>;
    offsetCount: number;
    offsetNext: number;
    delayWindow: number;
    windowHold: number;
    windowRaisedAt: number;
    starvedAt: number;
    starvedTicks: number;
    projectedOffset: number | undefined;
    lateness: any;
    allowance: number | undefined;
    first: any;
    latest: any;
    tick: any;
    time: any;
    started: boolean | undefined;
    projectedLimit: any;
    projectedTick: number | undefined;
    projectedTime: any;
    pinned: boolean | undefined;
    constructor();
    record /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    updateDelayWindow(a: any): void;
    latestBefore(a: any): number | undefined;
    sample(a: any, b?: number, c?: any): any;
    sampleProjected /** @param {any} a @param {any} [b] */(a: any, b?: any): number | undefined;
}
declare namespace RemoteSnapshotClock {
    var MIN_DELAY_WINDOW_MS: number;
    var MAX_DELAY_WINDOW_MS: number;
    var DELAY_WINDOW_HOLD_MS: number;
    var MAX_DELAY_WINDOW_HOLD_MS: number;
    var DELAY_WINDOW_DECAY_MS: number;
    var STARVED_TICKS: number;
}
declare var linkgunwater: {};
declare class LinkGunWater {
    world: any;
    solids: any;
    bounds: any;
    point: any;
    end: any;
    source: {
        point: {
            x: number;
            y: number;
        };
        normal: {
            x: number;
            y: number;
        };
        fluid: null;
        surface: boolean;
    };
    hits: any[];
    hitPool: any[];
    seen: Set<any>;
    onPoint: (d: any) => boolean;
    onContains: (d: any) => boolean;
    inside: boolean;
    onEntry: (d: any, e?: any, f?: any, g?: any) => any;
    onSolid: (d: any) => -1 | 0;
    blocked: boolean;
    onFan: (d: any, e?: any, f?: any, g?: any) => any;
    fanFraction: any;
    onTarget: (d: any) => boolean;
    poolBody: any;
    fluids: any;
    entities: any;
    owner: any;
    static RANGE: any;
    static FULL_DAMAGE_RANGE: any;
    static MAX_TARGETS: any;
    static strength(a: any): number;
    constructor(a: any, b?: any, c?: any);
    contains /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    find /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    targets /** @param {any} a @param {any} [b] */(a: any, b?: any): any[];
    fanEnd(a: any, b?: () => number): {
        x: number;
        y: number;
    };
}
declare var grapplerope: {};
declare class GrappleRope {
    id: any;
    owner: any;
    shot: any;
    phase: number;
    travelled: number;
    lastX: number;
    lastY: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    flight: any[];
    body: any;
    localX: number;
    localY: number;
    corners: any[];
    reel: number;
    length: number;
    fast: boolean;
    click: number;
    winch: number;
    path: number | undefined;
    taut: boolean;
    grip: boolean;
    revision: number;
    constructor(a: any, b?: any, c?: any);
    launch /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): this;
    get attached(): boolean;
    fly /** @param {any} a @param {any} [b] */(a: any, b?: any): false | null;
    attach /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static cast /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        x: number;
        y: number;
        nx: number;
        ny: number;
        fraction: number;
        body: null;
    } | null;
    static toLocal /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static toWorld /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    pathLength /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    setReel(a: any): void;
    setTrigger /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    follow /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    sweepEnd /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    carry(): boolean;
    moveAnchor(): boolean;
    setPath(a: any, b: any, c: any, d: any, e?: any): void;
    unfold /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    wrap /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): void;
    static isTerrain /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static isBlocked /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
    static findCorner /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): {
        x: number;
        y: number;
        body: null;
    } | null;
    static considerVertex /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static onFixture(a: any): boolean;
    applyReel /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    getWinchChange /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    getTopSpeed /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
    getReach(): number;
    solve(a: any, b: any, c: any, d?: boolean): void;
    static pullOf /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): number;
    static predict /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): any;
    static push /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static reelDirection /** @param {any} a @param {any} [b] */(a: any, b?: any): -1 | 0 | 1;
    isHookNear /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
    static passes /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): boolean;
    static flipDirection /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
}
declare namespace GrappleRope {
    var FLYING: number;
    var ATTACHED: number;
    var SPEED: number;
    var DRAG: number;
    var GRAVITY_SCALE: number;
    var RANGE: number;
    var MIN_LENGTH: number;
    var REEL_SPEED: number;
    var FAST_REEL: number;
    var WINCH_RATE: number;
    var WINCH_GAIN: number;
    var PAY_RATE: number;
    var CLIMB_SPEED: number;
    var SPIN_SPEED: number;
    var MAX_STORE: number;
    var STEP: number;
    var TAP_TICKS: number;
    var CLEARANCE: number;
    var MAX_STEP: number;
    var MAX_CORRECTION: number;
    var MAX_PULL_SPEED: number;
    var MAX_SPIN: number;
    var MAX_CORNERS: number;
    var MAX_FOLDS_PER_STEP: number;
    var FLIP_SPEED: number;
    var GLIDE_DAMPING: number;
    var GLIDE_TICKS: number;
    var SWING_FORCE: number;
    var FIRE_TICKS: number;
    var SHOULDER_Y: number;
    var HOOK_RADIUS: number;
    var FOLD_CATEGORIES: number;
    var HOOK_CATEGORIES: number;
    var from: {
        x: number;
        y: number;
    };
    var to: {
        x: number;
        y: number;
    };
    var predicted: {
        x: number;
        y: number;
    };
    var velocity: {
        x: number;
        y: number;
    };
    var bounds: {
        lowerBound: {
            x: number;
            y: number;
        };
        upperBound: {
            x: number;
            y: number;
        };
    };
    var sweep: {
        pivotX: number;
        pivotY: number;
        fromX: number;
        fromY: number;
        toX: number;
        toY: number;
        side: number;
        cosine: number;
        distance: number;
        vertex: {
            x: number;
            y: number;
            body: null;
        };
    };
    var ray: {
        hit: boolean;
        closestOnly: boolean;
        borrowHit: boolean;
        rayMaskBits: number;
        ReportFixture(a: any, b?: any, c?: any, d?: any): -1 | null;
    };
    var hit: {
        x: number;
        y: number;
        nx: number;
        ny: number;
        fraction: number;
        body: null;
    };
    var hookRay: {
        closestOnly: boolean;
        borrowHit: boolean;
        rayMaskBits: number;
        ReportFixture(a: any, b?: any, c?: any, d?: any): -1 | null;
    };
}
declare var grapplecontroller: {};
declare class GrappleController {
    manager: any;
    ropes: Map<any, any>;
    waiting: any[];
    triggers: any[];
    history: {
        tick: number;
        shot: number;
        x: number;
        y: number;
        reel: number;
        fast: boolean;
        length: number;
        folds: number;
        tether: {
            x: number;
            y: number;
            rest: number;
            share: number;
            reach: number;
            grip: boolean;
        };
    }[];
    replayed: {
        x: number;
        y: number;
        u: number;
        v: number;
    }[];
    castHook: (b: any, c?: any) => {
        x: number;
        y: number;
        nx: number;
        ny: number;
        fraction: number;
        body: null;
    } | null;
    onEvent: any;
    jetPressed: boolean | undefined;
    jetBlocked: boolean | undefined;
    triggerHeld: any;
    flip: number | undefined;
    triggerSeq: any;
    reel: number | undefined;
    glideTicks: number | undefined;
    fireTick: any;
    letGoTick: any;
    letGoShot: any;
    disputed: {
        state: any;
        tick: any;
    } | null | undefined;
    constructor(a: any);
    reset(): void;
    resetInput(): void;
    isPredicted(a: any): boolean;
    queueTrigger /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    beginTick /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    expire /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    launch /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    letGo(a: any): void;
    drop(a: any): void;
    getSteering /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number | null;
    endInput /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    step(a: any): void;
    findCarrier(a: any): boolean;
    getHauledBody(a: any): any;
    stepOwn /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    stepRemoteHook /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    stepCorpse /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    record(a: any): void;
    recordTether /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    replay /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    onCorrection /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    recorded(a: any): {
        tick: number;
        shot: number;
        x: number;
        y: number;
        reel: number;
        fast: boolean;
        length: number;
        folds: number;
        tether: {
            x: number;
            y: number;
            rest: number;
            share: number;
            reach: number;
            grip: boolean;
        };
    } | null;
    acceptState(a: any): void;
    applyWaiting(): void;
    apply(a: any): void;
    setAuthority /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    reconcile(a: any): void;
    isSameAnchor /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    adopt(a: any): void;
    onLife /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace GrappleController {
    var HISTORY: number;
    var STRAIGHT: any[];
    var STEP_SECONDS: number;
    var MAX_WAIT_MS: number;
    var DISPUTE_TICKS: number;
    var ANCHOR_TOLERANCE: number;
    var LENGTH_TOLERANCE: number;
}
declare var manager: {};
declare class NetworkBinaryReader {
    buffer: any;
    view: DataView<any>;
    offset: number;
    constructor(a: any);
    ensure(a: any): void;
    readUint8(): any;
    readUint32(): number;
    readFloat64(): number;
    readVarUint(a?: number): number;
    readVarUint32(): number;
    readVarInt32(): number;
    readString(): string | number;
}
declare class NetworkTransform {
    px: any;
    py: any;
    j: any;
    ttl: any;
    k: any;
    z: any;
    n: any;
    m: any;
    q: any;
    x: any;
    y: any;
    u: any;
    v: any;
    w: any;
    r: any;
    op: any;
    nid: any;
    i: any;
    tick: any;
    constructor();
    copy(): {};
}
declare class NetworkUpdateBuffer {
    length: number;
    head: number;
    tail: number;
    capacity: number;
    used: number;
    free: any[];
    objects: any[];
    keys: any[];
    latest: Map<any, any>;
    replaceable: Map<any, any>;
    networkIds: Map<any, any>;
    carryingBacklog: boolean;
    arrival: number;
    scratch: {};
    transform: NetworkTransform;
    poseSample: {};
    values: string | undefined;
    shiftedArrival: any;
    constructor();
    grow(): void;
    allocate /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    remove(a: any): void;
    getKey /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    append /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    appendTransform /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    finishAppend /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    hasEssentialData(a: any): boolean;
    hasEssentialObjectData(a: any): boolean;
    coalesce /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    oldestServerTick(): number;
    headAge(a: any): any;
    hasPendingStruckBlast(a: any): boolean;
    isBorrowed(a: any): boolean;
    readTransform(a: any): NetworkTransform;
    shift(): any;
    clear(): void;
}
declare class Manager extends PIXI.EventEmitter {
    sid: any;
    p: PhysicsWorker;
    localUidPool: any;
    inBuffer: NetworkUpdateBuffer;
    bodies: {};
    explosions: any[];
    animated: {};
    animAttribs: any[];
    localPlayer: Player | null;
    players: {};
    playerList: any[];
    teams: any[];
    audioManager: AudioManager;
    backgroundNetworkActive: boolean;
    resetSimulationDelta: boolean;
    worldInitialized: boolean;
    suspended: boolean;
    simulationTick: number;
    simulationAccumulatorMs: number;
    interpolatedBodies: any[];
    pendingPresentationBodies: any[];
    pendingBodyConnections: {};
    environment: any;
    pendingSyncOps: any[];
    pendingSyncOpTtl: number;
    lastTransformTick: number;
    lastAppliedTick: number;
    remoteViewTick: any;
    remoteSnapshotTick: any;
    remotePresentationClock: RemoteSnapshotClock | null;
    networkBodies: {};
    pendingNetworkUpdates: {};
    pendingNetworkUpdateCount: number;
    retiredNetworkRanges: any[];
    lastAckedInputSeq: number;
    debugClientPerformance: boolean;
    lastPhysicsUpdateMs: number | null;
    lastPhysicsSteps: number;
    syncStats: {
        droppedStaleFrames: number;
        queuedMissingStates: number;
        pendingStateExpirations: number;
        droppedStaleCorrections: number;
        correctionDistance: number;
        rawCorrectionDistance: number;
        pendingProjectionDistance: number;
    };
    prediction: PredictionController;
    weaponPrediction: WeaponPredictionController;
    grapple: GrappleController;
    predictionStats: {
        predictedInputs: number;
        pendingInputs: number;
        ignoredSmallCorrections: number;
        smoothedCorrections: number;
        snappedCorrections: number;
        maxCorrectionDistance: number;
        maxRawCorrectionDistance: number;
        staleCorrectionDrops: number;
        projectedCorrections: number;
        avoidedSnapCorrections: number;
        cappedProjectedCorrections: number;
        skippedProjectionIncreasedCorrection: number;
        maxPendingProjectionDistance: number;
    };
    trackedPlayerSid: any;
    lastScoringPlayerId: any;
    onPlayerSpawn: any;
    physicsMessageMap: {
        [PhysicsMessage.UPDATE_OBJECT]: (a: any) => void;
        [PhysicsMessage.UPDATE_OBJECT_BATCH]: (a: any) => void;
        [PhysicsMessage.UPDATED]: () => void;
        [PhysicsMessage.ADDED]: (a: any) => void;
        [PhysicsMessage.REMOVED]: (a: any) => void;
        [PhysicsMessage.SUBMERGE]: (a: any) => void;
        [PhysicsMessage.SURFACE]: (a: any) => void;
        [PhysicsMessage.ARROW_PIN]: (a: any) => void;
        [PhysicsMessage.CORPSE_SEVERED]: ({ id: a, part: b, joints: c }: {
            id: any;
            joints: any;
            part: any;
        }) => void;
    } | undefined;
    localObjectMap: {
        [ParticleEffects.LOCAL_SAW]: (a: any) => void;
        [ParticleEffects.LOCAL_PUNCH]: (a: any) => void;
        [ParticleEffects.LOCAL_EXP]: (a: any) => void;
        [ParticleEffects.LOCAL_LINK_GUN]: (a: any) => void;
    } | undefined;
    stateChangeAgentMap: {
        [StateChange.Agent.ALIVE]: (a: any, b?: any) => void;
        [StateChange.Agent.HEALTH]: (a: any, b?: any) => void;
        [StateChange.Agent.COMBO]: (a: any, b?: any) => boolean;
        [StateChange.Agent.TELEPORT]: (a: any) => boolean;
        [StateChange.Agent.INSERTION]: () => boolean;
        [StateChange.Agent.MESSAGE]: (a: any, b?: any) => false | undefined;
        [StateChange.Agent.HOSTILE]: (a: any, b?: any) => boolean;
        [StateChange.Agent.WEB_SLOW]: (a: any, b?: any) => void;
        [StateChange.Agent.GRAPPLE]: (a: any) => void;
    } | undefined;
    stateChangeModelMap: {
        [StateChange.Model.PAINT_IMPACT]: (a: any) => null;
        [StateChange.Model.PAINT_LINE]: (a: any) => null;
        [StateChange.Model.KILL]: (a: any) => boolean;
        [StateChange.Model.ENVIRONMENT]: (a: any) => boolean;
        [StateChange.Model.ENERGY_RADIUS]: (a: any) => boolean;
        [StateChange.Model.END_DB_MATCH]: (a: any) => boolean;
        [StateChange.Model.INITIAL]: (a: any) => boolean;
        [StateChange.Model.WAVE]: (a: any) => boolean;
    } | undefined;
    stateChangeItemMap: {
        [StateChange.Item.CARRY_OBJECTIVE]: (a: any) => boolean;
        [StateChange.Item.DROP_OBJECTIVE]: (a: any) => boolean;
        [StateChange.Item.SCORE_OBJECTIVE]: (a: any) => boolean;
        [StateChange.Item.RETURN_OBJECTIVE]: (a: any) => boolean;
        [StateChange.Item.GORE]: (a: any, b?: any) => null;
    } | undefined;
    stateChangeMap: {
        [StateChange.Agent.RANGE]: (a: any, b?: any) => any;
        [StateChange.Model.RANGE]: (a: any, b?: any) => boolean | null;
        [StateChange.Item.RANGE]: (a: any, b?: any) => any;
    } | undefined;
    releaseRemoteWaterTransitionHandler: ((a: any, b?: any, c?: any) => void) | undefined;
    linkGunWater: LinkGunWater | null | undefined;
    deathCount: any;
    pendingOwnerUpdates: any[] | undefined;
    bufferedRemoteView: boolean | undefined;
    contactHitTimeline: boolean | undefined;
    reportsCursor: boolean | undefined;
    releaseRemoteContactHandler: ((a: any, b?: any, c?: any) => void) | undefined;
    ownerInputSnapshotTick: boolean | undefined;
    ownerInputTickOffset: number | undefined;
    objectTickOffset: number | undefined;
    remoteSnapshotStep: number | undefined;
    remoteSnapshotTime: any;
    remoteColliderEffects: any;
    remoteColliderEffectSpare: any;
    remoteViewBase: any;
    remoteViewTime: number | undefined;
    remoteViewProjected: boolean | undefined;
    remoteViewLimit: any;
    hitMotionTick: any;
    remoteViewHold: {
        ticks: number;
        fraction: number;
        advanced: boolean;
        latest: undefined;
        start: number;
    } | undefined;
    ownSweepFrom: {
        x: number;
        y: number;
    } | undefined;
    ownSweepTo: {
        x: number;
        y: number;
    } | undefined;
    drawnRoot: {
        x: number;
        y: number;
    } | undefined;
    camera: any;
    mode: any;
    transformIds: Uint32Array<any> | undefined;
    transformMasks: Uint16Array<any> | undefined;
    transformValues: Float64Array<ArrayBuffer> | undefined;
    pendingStaticSnapshotOps: any;
    awaitingResync: boolean | undefined;
    networkPackets: any[] | undefined;
    networkPacketBytes: number | undefined;
    lastResyncRequestAt: number | undefined;
    networkArrivalTime: any;
    networkPacketTime: any;
    waypoints: {} | undefined;
    frameWorkStartedAt: number | undefined;
    frameNetworkMs: number | undefined;
    frameCostMs: any;
    frameSpareMs: number | undefined;
    frameCatchUpStepMs: number | undefined;
    networkProcessedOps: number | undefined;
    networkProcessSpentMs: number | undefined;
    networkIngestSpentMs: number | undefined;
    frameCatchUpBudgetMs: number | undefined;
    simulationClockAt: number | undefined;
    simulationInProgress: boolean | undefined;
    frameIntervalMs: any;
    simulationLagging: boolean | undefined;
    simulatedAt: number | undefined;
    lastScoringPlayer: any;
    presentationAlpha: number | undefined;
    weaponPresentationOwners: any[] | undefined;
    weaponPresentationPass: any;
    spentProjectiles: Map<any, any> | undefined;
    static get geometry(): any;
    constructor(a: any);
    _initMessageMaps(): void;
    isBotActor(a: any, b?: any): boolean;
    getHudActorName(a: any, b?: any): any;
    getHudActorColor(a: any, b?: any, c?: number): number;
    _playWaterSplash(a: any): void;
    _onSubmerge(a: any): void;
    claimPlayerWaterEntry(a: any): boolean;
    _onSurface(a: any): void;
    _setAuthoritativePlayerSubmerged /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    playerWaterEffect /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    presentWaterTransition(a: any): void;
    releaseRemoteWaterTransition /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    _onLocalRaycast(a: any): void;
    _onLocalExplosion(a: any): void;
    _onLocalLinkGun(a: any): void;
    _onCorpseSevered({ id: a, part: b, joints: c }: {
        id: any;
        joints: any;
        part: any;
    }): void;
    _scAgentAlive /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    limitDeadBodyparts(): void;
    despawnCorpse(a: any): void;
    anchorRemoteCorpse(a: any): void;
    _scAgentHealth /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    presentAuthoritativeProjectileHit /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    _scAgentCombo /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    _scAgentTeleport(a: any): boolean;
    _scAgentInsertion(): boolean;
    _scAgentMessage /** @param {any} a @param {any} [b] */(a: any, b?: any): false | undefined;
    _scModelKill(a: any): boolean;
    _scModelEnvironment(a: any): boolean;
    _scModelEnergyRadius(a: any): boolean;
    _scModelEndDbMatch(a: any): boolean;
    _scModelInitial(a: any): boolean;
    _scModelWave(a: any): boolean;
    _scItemCarryObjective(a: any): boolean;
    _scItemDropObjective(a: any): boolean;
    _scItemScoreObjective(a: any): boolean;
    _scItemReturnObjective(a: any): boolean;
    _scItemGore /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    _pendingKey /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    getPendingBodyConnectionKey /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    clearPendingBodyConnection /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    attachObjectiveToCarrier(a: any): boolean;
    resolvePendingBodyConnections(a?: number): void;
    preContact /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    contact /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    releaseRemoteContact /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    processBuffer(a?: number, b?: number): number;
    getNetworkUpdateBuffer(): NetworkUpdateBuffer;
    _processAdd(a: any): void;
    _processSyncOp(a: any): boolean;
    _processStateOp(a: any, b?: boolean): boolean;
    _processUpdateOp(a: any, b?: boolean): boolean;
    alignObjectTick(a: any): any;
    presentSimulatedPose(a: any): void;
    recordRemoteHitSnapshot /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    applyExternalForceUpdate /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    recordRemoteHitClock(a: any): void;
    getRemoteColliderTick(): any;
    deferRemoteColliderEffect(a: any, b: any, c: any, d?: any, e?: any, f?: any): boolean;
    releaseRemoteColliderEffects(): void;
    clearRemoteColliderEffects(): void;
    presentRemoteHitTimeline(a?: number): void;
    recordPresentedHitMotion /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any): void;
    rebuildHitMotionBoxes /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    sampleRemoteHitMotion /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): any;
    getShotViewTick(): any;
    prepareProjectileHitMotion(a: any, b?: boolean): void;
    prepareActorHitMotion /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateRemoteViewHold /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        ticks: number;
        fraction: number;
        advanced: boolean;
        latest: undefined;
        start: number;
    };
    updateRemoteProjectionBlend(a: any, b: any, c: any, d: any, e?: any, f?: number, g?: boolean): void;
    sampleRemoteCoastBody /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean;
    advanceRemoteCoast /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    static remoteCoastWeight(a: any): number;
    recordKinematicSnapshot /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    getAuthoritativeKinematicPose /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    processPendingOwnerUpdates(): void;
    smoothPresentationCorrection(a: any, b: any, c: any, d?: boolean, e?: number): void;
    smoothMovingRiderCorrection /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static translatePresentationSamples /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    static decayPresentationCorrection(a: any): void;
    findRetiredNetworkRange(a: any): number;
    isNetworkIdRetired(a: any): boolean;
    setNetworkIdRetired /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    registerNetworkBody /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    takePendingNetworkUpdate(a: any): any;
    _processNetworkUpdate(a: any): boolean;
    getMissingStateDependency(a: any): any;
    queueMissingSyncOp /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    retryPendingSyncOps(a?: number): void;
    _processRemove(a: any): void;
    presentAuthoritativeTerrainStrike /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    static isSameStrike /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    flyOnInputClock(a: any, b: any, c?: number): void;
    flyBulletOnInputClock /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    sweepOwnPastBody /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    predictProjectileBurst(a: any, b: any, c?: boolean, d?: number): void;
    static matchesProjectileBurst /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    attachStruckBlast(a: any): void;
    getDrawnRoot(a: any): {
        x: number;
        y: number;
    };
    _scAgentHostile /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    queueBodyExplosion(a: any, b?: any): boolean;
    _processExplosions(a?: number): void;
    createLocalPlayer /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    createAgent /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    setCamera(a: any): void;
    instantiate(a: any, b?: any): any;
    createGameObject(a: any, b?: any): GameObject;
    applySettings(a: any): void;
    getLocalPlayer(): Player | null;
    readBinaryUpdateKey(a: any): any;
    readBinaryUpdateValue(a: any, b?: number): any;
    readBinaryUpdateMap(a: any, b?: number): {};
    readBinaryUpdateOp(a: any): any;
    readBinaryAddParams(a: any): any;
    readBinaryAddOp(a: any): {
        op: string;
    };
    pushSyncPacket(a: any): any;
    pushBinaryUpdatePacket(a: any, b?: any): any;
    pushUpdates(a: any): void;
    pushTransformPacket(a: any, b?: any): boolean;
    ensureTransformCapacity(a: any): void;
    appendUpdates /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    requestNetworkResync(): void;
    enqueueNetworkPacket /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    ingestNetworkPackets(a?: number): void;
    requestLocalObject(a: any): void;
    applyStateChange(a: any): false | ((a: any, b?: any) => any) | null;
    clear(): void;
    destroy(): void;
    getPlayerById(a: any): any;
    getLastScoringPlayer(): any;
    trackPlayer(a: any): void;
    setTrackObject(a: any, b?: boolean): void;
    setAnnihilatorGuidance /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    clearTrackedPlayer(a: any): void;
    getTrackObject(): any;
    beginBackgroundUpdates(): void;
    getFrameCatchUpBudget(a: any): number;
    getFrameCatchUpRemaining(): number;
    endFrame(): void;
    recordFrameCost(a: any): void;
    processNetworkUpdates(a?: boolean): void;
    skipSimulationTicks(a: any, b?: boolean): void;
    absorbSimulationStall(a: any): number;
    update(a: any): void;
    static clampSimulationDelta(a: any): number;
    static getFixedSimulationStepMs(): number;
    showPlayerChat(a: any, b: any, c?: boolean): void;
    showBotChat /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onPlayerJet /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    resume(): void;
    suspend(): void;
    applyEnvironment(a: any): void;
    focus(): void;
    mute(a: any): void;
    onPhysicsMessage(a: any): void;
    onPackedUpdateBatch(a: any): void;
    onAdded(a: any): void;
    onPlayerAdded /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    processContacts(a: any, b?: any): boolean;
    captureProjectileImpact(a: any, b: any, c?: any): void;
    applyPhysicsContacts /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onUpdateObject(a: any): void;
    applyPhysicsUpdate /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] @param {any} [l] @param {any} [m] @param {any} [n] @param {any} [p] @param {any} [q] @param {any} [r] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any, l?: any, m?: any, n?: any, p?: any, q?: any, r?: any): void;
    preparePresentationSmoothing(a: any): void;
    static seedRoundPresentation(a: any): void;
    capturePhysicsPresentation /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    isActorPresentationVisible(a: any): boolean;
    static isPresentationBodyInView /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
    updateActorPresentationVisibility(a: any): void;
    resetActorPresentationBody(a: any): void;
    prepareActorFrozenPresentation(a: any): void;
    presentPhysicsBodies(a: any): void;
    static kinematicPresentationAlpha /** @param {any} a @param {any} [b] */(a: any, b?: any): 1 | null;
    static applyPhysicsPresentation(a: any, b: any, c?: number, d?: number, e?: any): void;
    static shortestAngleDelta /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    finalizePhysicsPresentation(a: any): void;
    updateRagdollPresentation(a: any): void;
    onUpdated(): void;
    onRemoved(a: any): void;
}
declare namespace Manager {
    var MAX_DEAD_BODYPARTS: number;
    var DefaultEnvironment: {
        weather: {
            precipitation: {
                type: string;
                intensity: number;
            };
        };
        gravity: {
            x: number;
            y: number;
        };
        gradient: {
            topColor: string;
            bottomColor: string;
            topY: number;
            bottomY: number;
        };
        settings: {
            energy: number;
        };
    };
    var NETWORK_TRANSFORM_FIELDS: {
        name: string;
        bit: number;
        scale: number;
        bytes: number;
        type: string;
    }[];
    var NETWORK_MOTION_FIELDS: string[];
    var NETWORK_TRANSFORM_FIELD_BY_NAME: any;
    var NETWORK_MOTION_MASK: number;
    var NETWORK_PROCESS_BUDGET_MS: number;
    var NETWORK_PROCESS_MAX_OPS: number;
    var NETWORK_STALE_BUDGET_MS: number;
    var NETWORK_STALE_AGE_MS: number;
    var FRAME_COST_SMOOTHING: number;
    var FRAME_RESERVE_MS: number;
    var NETWORK_MAX_QUEUED_OPS: number;
    var NETWORK_MAX_PENDING_OWNER_UPDATES: number;
    var NETWORK_MAX_PENDING_BODY_TRANSFORMS: number;
    var NETWORK_MAX_QUEUED_BYTES: number;
    var NETWORK_MAX_QUEUED_PACKETS: number;
    var NETWORK_MAX_QUEUE_AGE_MS: number;
    var NETWORK_CATCHUP_PACKETS: number;
    var NETWORK_CATCHUP_BUDGET_MS: number;
    var NETWORK_CATCHUP_MAX_OPS: number;
    var NETWORK_UPDATE_MARKER: number;
    var NETWORK_UPDATE_VERSION: number;
    var NETWORK_BINARY_MAX_DEPTH: number;
    var NETWORK_SYNC_MARKER: number;
    var NETWORK_SYNC_VERSION: number;
    var NETWORK_SYNC_HEADER_BYTES: number;
    var NETWORK_BINARY_MAX_OPS: number;
    var NETWORK_BINARY_MAX_COLLECTION_LENGTH: number;
    var NETWORK_VALUE_NULL: number;
    var NETWORK_VALUE_FALSE: number;
    var NETWORK_VALUE_TRUE: number;
    var NETWORK_VALUE_UINT: number;
    var NETWORK_VALUE_SINT: number;
    var NETWORK_VALUE_FLOAT64: number;
    var NETWORK_VALUE_STRING: number;
    var NETWORK_VALUE_ARRAY: number;
    var NETWORK_VALUE_OBJECT: number;
    var NETWORK_VALUE_DECIMAL_100: number;
    var NETWORK_VALUE_DECIMAL_1000: number;
    var NETWORK_VALUE_DECIMAL_10000: number;
    var NETWORK_OP_GENERIC: number;
    var NETWORK_OP_ADD: number;
    var NETWORK_OP_UPDATE: number;
    var NETWORK_BINARY_OPS: (string | null)[];
    var NETWORK_REF_NONE: number;
    var NETWORK_REF_NETWORK_ID: number;
    var NETWORK_REF_STRING_ID: number;
    var NETWORK_BINARY_KEYS: (string | null)[];
    var NETWORK_BINARY_TEXT_DECODER: TextDecoder;
    var BASE_SIMULATION_STEP_MS: number;
    var FRAME_TARGET_MS: number;
    var REMOTE_CORRECTION_MAX_PIXELS: number;
    var REMOTE_CORRECTION_HALF_LIFE_MS: number;
    var REMOTE_CORRECTION_SNAP_PIXELS: number;
    var REMOTE_PROJECTION_BLEND_HALF_LIFE_MS: number;
    var REMOTE_HIT_BLEND_LIMIT: number;
    var REMOTE_BRAKE_MIN_DECELERATION: number;
    var REMOTE_PROJECTION_BLEND_SNAP: number;
    var REMOTE_PROJECTION_BLEND_STALE_MS: number;
    var REMOTE_COLLIDER_EFFECT_MAX_WAIT_MS: number;
    var REMOTE_COLLIDER_EFFECT_TOLERANCE: number;
    var MAX_REMOTE_COLLIDER_EFFECTS: number;
    var WATER_ENTRY_REPEAT_STEPS: number;
    var REMOTE_COLLIDER_TICK_EPSILON: number;
    var KINEMATIC_CORRECTION_FREQUENCY: number;
    var OBJECT_TICK_TOLERANCE: number;
    var KINEMATIC_BODY_TYPE: number;
    var KINEMATIC_HISTORY_SIZE: number;
    var LOCAL_CORRECTION_MAX_PIXELS: number;
    var LOCAL_CORRECTION_HALF_LIFE_MS: number;
    var LOCAL_CORRECTION_SNAP_PIXELS: number;
    var MAX_CATCH_UP_STEPS: number;
    var MAX_SIMULATION_DEBT_MS: number;
    var MAX_SIMULATION_STALL_MS: number;
    var STEP_EPSILON_MS: number;
    var PACKED_UPDATE_CONTACTS: number;
    var NETWORK_BINARY_UPDATE_FIELDS: ({
        name: string;
        bit: number;
        scale: number;
        bytes: number;
        type: string;
    } | {
        name: string;
        bit: number;
        type: string;
    })[];
    var NETWORK_BINARY_ADD_FIELDS: any[];
    var NETWORK_BINARY_ADD_PARAM_FIELDS: any[];
    var STRIKE_MATCH_DISTANCE: number;
    var OWN_BODY_REACH: number;
    var OWN_BODY_PASSED: number;
    var OWN_BODY_STRUCK: number;
    var STRUCK_BLAST_LOOKAHEAD: number;
    var MAX_SPENT_PROJECTILES: number;
}
declare var canvas: {};
declare class Canvas extends PIXI.EventEmitter {
    settings: any;
    performanceMode: boolean;
    manager: any;
    displayed: any[];
    displayedAnimatedStatics: any[];
    displayedLookup: any[];
    displayedStamp: number;
    staticVisibilityPadding: number;
    staticVisibilityBounds: {
        minX: number;
        minY: number;
        maxX: number;
        maxY: number;
    };
    dynamicObjects: any;
    emitters: any;
    players: any;
    stuckArrows: any;
    sludgeBlobs: any;
    sludgeLandings: any[];
    dissolve: any[];
    ropes: any;
    ropeViewportBounds: {
        minX: number;
        minY: number;
        maxX: number;
        maxY: number;
    };
    projectileTrailPool: any[];
    lightningPool: any[];
    goreDecals: any[];
    pendingEffects: any[];
    terrainGoreTextureNames: string[];
    staticEmitters: any;
    onBurnFlameSparkBinding: (a: any) => void;
    mapBounds: {
        minX: number;
        maxX: number;
        minY: number;
        maxY: number;
    };
    staticBuffer: any[];
    terrainMesh: {
        segments: never[];
        index: null;
    };
    terrainOutlines: {
        layer: number;
        chunks: string;
        index: any;
        displayed: never[];
    } | null;
    fb: {
        search: () => never[];
    };
    onStaticObjectAddedBinding: (a: any) => void;
    onGameObjectAddedBinding: (a: any, b?: boolean) => void;
    handlers: {
        onStaticObjectAdded: (a: any) => void;
        onGameObjectAdded: (a: any, b?: boolean) => void;
        onGameObjectRemoved: (a: any) => void;
        onCorpseDespawned: (a: any) => void;
        onProjectileBurst: (a: any) => void;
        onProjectileResumed: (a: any) => void;
        onProjectileConfirmed: (a: any, b?: any) => void;
        onGameObjectContact: (a: any) => void;
        onPaintLine: (a: any) => void;
        onPaintImpact: (b: any) => void;
        onUpdateLabel: (b: any) => void;
        onRemoveLabel: (b: any) => void;
        onAgentStateChange: (a: any) => void;
        onClear: () => void;
        onPlayerScore: (a: any) => void;
        onCreateEffect: (b: any) => void;
        onUpdateEnvironment: (a: any) => void;
        onFocus: () => void;
        onPlayerDeath: (a: any) => void;
        onPlayerCombo: () => void;
    };
    gradient: Gradient | PIXI.Sprite;
    zombieGradient: Gradient | PIXI.Sprite;
    world: PIXI.Container<PIXI.ContainerChild>;
    parallax: Parallax;
    zombieParallax: Parallax;
    teamTrailsEnabled: boolean;
    zombieSurvivalMode: boolean;
    zombieDefeatActive: boolean;
    zombieWaveActive: boolean;
    zombieBackgroundTarget: number;
    zombieBackgroundBlend: number;
    zombieBackgroundKey: any;
    zombieStormPrepared: boolean;
    environmentData: any;
    backgroundsEnabled: boolean;
    background: Background | PIXI.Container<PIXI.ContainerChild>;
    zombieBackground: Background | PIXI.Container<PIXI.ContainerChild>;
    _1: PIXI.Container<PIXI.ContainerChild>;
    _2: PIXI.Container<PIXI.ContainerChild>;
    _3: PIXI.Container<PIXI.ContainerChild>;
    _4: PIXI.Container<PIXI.ContainerChild>;
    _5: PIXI.Container<PIXI.ContainerChild>;
    actorGlowLayer: PIXI.RenderLayer;
    box2dDebugDraw: any;
    waypointGraph: any;
    bgParticleContainer: ParticleContainer;
    fgParticleContainer: ParticleContainer;
    spiderLayer: PIXI.Container<PIXI.ContainerChild>;
    labelContainer: LabelContainer;
    fxMap: {
        [ParticleEffects.LOCAL_PUNCH]: (a: any) => void;
        [ParticleEffects.LOCAL_EXP]: (a: any) => void;
        [ParticleEffects.LOCAL_SAW]: (a: any) => void;
        [ParticleEffects.LOCAL_LINK_GUN]: (a: any) => void;
    };
    worldFilterArea: PIXI.Rectangle;
    energyBoundaryRadius: number;
    hasEnergyBoundary: boolean;
    layers: (Background | PIXI.Container<PIXI.ContainerChild> | Parallax)[];
    scene: PIXI.Container<PIXI.ContainerChild> | undefined;
    cam: Camera;
    mouse: {
        x: number;
        y: number;
    };
    rightdown: boolean;
    lineSize: number;
    minDelta: number;
    zoomFunction: (() => void) | (() => void) | null;
    sceneFilter: PIXI.AlphaFilter | null | undefined;
    trialBaseline: any;
    sampleTime: number | undefined;
    sampleFrames: number | undefined;
    stableWindows: number | undefined;
    resolutionCooldown: number | undefined;
    scaleTarget: number | undefined;
    paintStepPoints: any[] | undefined;
    releaseRemotePaintStepHandler: ((a: any, b?: any, c?: any) => void) | undefined;
    proneSlideDustPoints: any[] | undefined;
    proneSlideDustEffect: any;
    releaseRemoteSlideDustHandler: ((a: any, b?: any, c?: any) => void) | undefined;
    goreFadeElapsed: number | undefined;
    presentationSuspended: boolean | undefined;
    paintLines: PaintLineLayer | undefined;
    pendingBulletSpawns: any[] | undefined;
    fillOwners: any;
    restoreFills: any;
    fillBatches: any[] | null | undefined;
    dirtyFillLayers: Set<any> | null | undefined;
    looseView: {
        x: number;
        y: number;
        scale: number;
        width: number;
        height: number;
        age: number;
        time: number;
    } | undefined;
    goreCells: Map<any, any> | undefined;
    paintEffects: PaintEffects | undefined;
    flameEffects: FlameEffects | undefined;
    rocketEffects: RocketEffects | undefined;
    bulletTrails: BulletTrails | undefined;
    explosionEffects: ExplosionEffects | undefined;
    fireworkEffects: FireworkEffects | undefined;
    cameraMotionReset: boolean | undefined;
    pendingWeaponUses: any[] | undefined;
    thermalCorpses: any;
    electricCorpses: any;
    corpseFlames: any;
    localBulletSpawnPoint: PIXI.Point | undefined;
    localBulletSpawnOrigin: PIXI.Point | undefined;
    heldReplays: any[] | undefined;
    endingBolts: any[] | undefined;
    deagleSpawnPoint: PIXI.Point | undefined;
    deagleSpawnOrigin: PIXI.Point | undefined;
    arrowTrailLaunchPoint: PIXI.Point | undefined;
    linkGunMuzzlePoint: PIXI.Point | undefined;
    linkGunMuzzleOrigin: PIXI.Point | undefined;
    paintMuzzlePoint: PIXI.Point | undefined;
    touchLookX: number | undefined;
    touchLookY: number | undefined;
    localCameraTargetPosition: {
        x: number;
        y: number;
    } | undefined;
    localCameraStanceOwner: any;
    localCameraStanceY: number | undefined;
    cameraMotionVX: number | undefined;
    cameraMotionVY: number | undefined;
    cameraMotionX: any;
    cameraMotionY: any;
    cameraFollowPlayer: any;
    cameraFollowTarget: any;
    cameraFollowX: any;
    cameraFollowY: any;
    surfaceTime: any;
    constructor(a?: {});
    createBackgroundLayer(): Background | PIXI.Container<PIXI.ContainerChild>;
    createGradientLayer(): Gradient | PIXI.Sprite;
    resetSceneResolution(): void;
    updateSceneResolution(a: any): void;
    getViewportRatio(): number;
    updateTransformedMouse(): void;
    setContainerPassive(a: any): void;
    setLayerPassive(a: any): void;
    updateGradientHitArea(): void;
    handleResize(): void;
    createAttributeLabel(a: any): any;
    removeEmitterId /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    prepareEffect /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    hasWaypointGraph(): boolean;
    clearWaypointGraph(): void;
    showWaypointGraph(a: any): void;
    setDebugDrawEnabled(a: any): boolean;
    emitEmitterEffect /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getEmitterVisualPosition(a: any): any;
    createPointEffect /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    attachStaticVisual(a: any): void;
    detachStaticVisual(a: any): void;
    tickStaticUniforms(a: any, b?: number): void;
    shouldUpdateVisibleStatics(): boolean;
    updateVisibleStatics(a?: number): void;
    updateAllEmitters(a?: number): void;
    updateSpawnProtectionBubbles(): void;
    updatePaintFootsteps(a: any): void;
    releaseRemotePaintStep /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    updateProneSlideDust(a: any): void;
    releaseRemoteSlideDust /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    isWorldPointNearViewport(a: any, b: any, c?: number): boolean;
    updateRopes(a?: number): void;
    isRopePhysicsNearViewport /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    updateGoreDecals(a?: number): void;
    static fadeGoreDecal(a: any): void;
    updateDissolve(a?: number): void;
    isPresentationActive(): boolean;
    discardTransientPresentation(): void;
    defaultCamera(): void;
    setManager(a: any): void;
    initDMVictoryAnimation(a: any): void;
    initCTFVictoryAnimation(a: any): void;
    endVictoryAnimation(): void;
    onUpdateEnvironment(a: any): void;
    setBackgroundGradient /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    getDarkestColor /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    setZombieBackgroundGradient /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    setParallax(a: any): void;
    setZombieSurvivalMode(a: any): void;
    setZombieWave(a: any): void;
    setZombieDefeatBackground(): void;
    startZombieStorm(): void;
    applyZombieBackground(): void;
    setZombieBackgroundTarget(a: any): void;
    updateZombieBackgroundTransition(a: any): void;
    applyZombieBackgroundBlend(a: any): void;
    updateEnvironmentLayers(a: any): void;
    onPlayerDeath(a: any): void;
    onPlayerCombo(): void;
    initial(): void;
    onStaticObjectAdded(a: any): void;
    onGameObjectAdded(a: any, b?: boolean): void;
    applyProjectileHandoff(a: any, b?: boolean): void;
    onProjectileConfirmed /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    processStaticBuffer(): void;
    batchStaticFills(): void;
    canBatchFill(a: any): any;
    prepareVisibleFills(): void;
    clearVisibleFills(): void;
    batchVisibleFills(a: any): void;
    buildTerrainOutlines(): void;
    updateVisibleTerrainOutlines /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    clearTerrainOutlines(): void;
    addPlayer(a: any): void;
    addSpider(a: any): void;
    popSpider /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    addDynamicObject(a: any): void;
    addStaticObject(a: any): void;
    areLineSegmentsOverlapping(a: any, b: any, c?: number): boolean;
    clearTerrainMesh(): void;
    buildTerrainDecalIndex(): void;
    static buildTerrainIndex(a: any): any;
    processTerrainMesh(): void;
    isOverlappingLineSegment(a: any, b: any, c: any, d?: number): boolean;
    getPlayerFromObject(a: any): any;
    raycastTerrain /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
    getClosestTerrainSurface /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        x: number;
        y: number;
        x1: any;
        y1: any;
        dx: any;
        dy: any;
        layer: any;
        go: any;
        poly: any;
    } | null;
    getPolygonArea(a: any): number;
    getLineIntersection /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): {
        x: any;
        y: any;
    };
    clipPolygonToTerrain /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    clipPolygonToSurface /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    clipPolygonToSurfaceBand /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    getTerrainDecalPolygons /** @param {any} a @param {any} [b] */(a: any, b?: any): any[] | null;
    destroyTerrainGoreDecal(a: any): void;
    getTerrainSurfaceDisplay(a: any): {
        layer: any;
        z: any;
    };
    createPaintBalloonDecal /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    createTerrainGoreMesh /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    updateLooseVisibility(): void;
    static visualRadius(a: any): any;
    updateGoreCell(a: any): void;
    indexGoreDecal(a: any): void;
    createTerrainGoreDecals(a: any, b?: number): 0 | 1;
    isTerrainContact(a: any): boolean;
    onDeadBodypartTerrainBounce /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getPaintEffects(): PaintEffects;
    getFlameEffects(): FlameEffects;
    getRocketEffects(): RocketEffects;
    getBulletTrails(): BulletTrails;
    getExplosionEffects(): ExplosionEffects;
    launchFirework /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    static waterSplashSize(a: any): "large" | "medium" | "small";
    static hasRocketExhaust(a: any): boolean;
    onPaintLine(a: any): void;
    clearPaintSmudges(a: any): void;
    restorePaintSmudges(a: any): void;
    addPaintBalloonSmudges /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    addPaintSmudge /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    drawPaintStream /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    updatePaintBeam(a: any, b: any, c?: boolean, d?: boolean, e?: any): void;
    onAgentStateChange(a: any): void;
    onPlayerScore(a: any): void;
    addStuckArrow /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateStuckArrow(a: any): void;
    updateStuckArrows(): void;
    clearStuckArrows(a: any): void;
    addSludgeCluster /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    addSludgeDeathBubbles /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateCorpseSpread(a: any): void;
    getLimbBlastDistance /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    scorchExplosionCorpse /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    clearExplosionScorch(a: any): void;
    addThermalCorpse(a: any): void;
    updateThermalCorpses(): void;
    shrinkThermalCorpse(a: any): void;
    clearThermalCorpse(a: any): void;
    static isThermalPartActive(a: any): boolean;
    static updateCorpsePartCenter(a: any): void;
    static createElectricCorpseFrames(): void;
    addElectricCorpse(a: any): void;
    updateElectricCorpses(): void;
    clearElectricCorpse(a: any): void;
    addCorpseFlame(a: any): void;
    addCorpseFlames /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateCorpseFlames(): void;
    clearCorpseFlames(a: any): void;
    addSludgeBubbles /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getSludgeHitLimb /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    createSludgeBlob /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): null;
    getNearestLimb /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    updateSludgeBlob(a: any): void;
    updateSludgeBlobs(): void;
    updateSludgeLandings(a: any): void;
    clearSludgeLandings(): void;
    clearSludgeBlobs(a: any, b?: boolean): void;
    onCorpseDespawned(a: any): void;
    releaseCorpse /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    dissolveBodyparts /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onGameObjectRemoved(a: any): void;
    onGameObjectContact(a: any): void;
    isFlameThrowerDamageSource(a: any): boolean;
    suppressPlayerDamageDecals(a: any, b: any, c?: any): boolean;
    isAlliedExplosionTarget /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    onPlayerDamage /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    onBotDamage /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    addEmitter /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateEmitters(a: any, b?: boolean, c?: number): number;
    removeEmitter /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    requestLocalObject /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onSubmerge(a: any): void;
    showWaterEntry(a: any): void;
    onSurface(a: any): void;
    punchFx(a: any): void;
    explosionFx(a: any): void;
    tryAddExplosionBurnFlame(a: any, b: any, c?: any): boolean;
    countBurningBodyparts(a: any): number;
    getExplosionBurnChance(a: any, b?: boolean): number;
    ensureSurvivingPlayerExplosionBurnFlame /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    sawFx(a: any): void;
    linkGunFx(a: any): void;
    createRope(a: any, b?: any, c?: any): null;
    realignBulletSpawns(): void;
    getBulletOwner(a: any): any;
    getWeaponMuzzle(a: any): PIXI.Point | null;
    getShotMuzzle(a: any): any;
    alignBulletSpawn(a: any, b?: any, c?: any): void;
    static isPredictedWeapon(a: any): any;
    startFlightReplay(a: any): boolean;
    finishFlightReplay(a: any): void;
    presentBolt({ sprite: a, offset: b, p: c }: {
        offset: any;
        p: any;
        sprite: any;
    }): any;
    presentFlightReplays(): void;
    alignBoltFlight(a: any): void;
    alignDeagleBulletSpawn(a: any, b?: any, c?: any): void;
    getPistolMuzzle(a: any): any;
    isWorldPointInView /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    static hasProjectileTrail(a: any): boolean;
    static getProjectileTrailHeadWidth(a: any): 5.25 | 7.5 | 8.25 | 9.75 | 11.25;
    seedArrowTrail /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    addProjectileTrail(a: any): any;
    releaseProjectileTrail /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    addBurnFlame(a: any): any;
    setAgentBurning /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    updateLivingBurnSpread(a: any): void;
    addMouthBlood(a: any, b: any, c?: number): void;
    addNeckBlood(a: any): void;
    addAmputationEffects /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    tryAddGoreRibbon(a: any, b?: () => number): any;
    applyBurnScorch(a: any, b?: any): boolean;
    restorePlayerBurnScorch(a: any): number;
    removeBurnFlame(a: any): boolean;
    getExplosionBurnTarget /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    onBurnFlameSpark(a: any): void;
    createLinkGunBeam(a: any, b: any, c: any, d: any, e?: number, f?: any, g?: any): void;
    presentLinkGunBeam(a: any, b: any, c: any, d: any, e: any, f: any, g: any, h?: any, k?: any, l?: any, m?: boolean): void;
    createEffect(a: any, b: any, c: any, d?: any): void;
    submitEffect(a: any): void;
    presentEffects(a?: boolean): void;
    presentEffect(a: any, b?: boolean): void;
    handleLocalEffect /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    normalizeEffectPoint(a: any): {
        x: number;
        y: any;
    } | null;
    isZeroEffectPoint(a: any): boolean;
    getObjectPhysicsPoint(a: any): {
        x: number;
        y: number;
    } | null;
    getContactBodypart(a: any): any;
    getContactEffectPoint(a: any): any;
    setEffectPhysicsPosition /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setEffectPosition /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    setEffectVelocity /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    setEffectRotation /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    applyFilters /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onContactFX /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    onAddFX(a: any): void;
    onRemoveFX(a: any): void;
    presentRemovalEffects /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onProjectileBurst(a: any): void;
    onProjectileResumed(a: any): void;
    onRemoveContactFX(a: any): void;
    onTriggerFX(a: any): void;
    onUseFX(a: any, b: any, c?: any): void;
    presentWeaponUse /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    presentPendingWeaponUses(): void;
    removeStaticObject(a: any): void;
    removeDynamicObject(a: any): void;
    removeRopesForTarget(a: any): number;
    removeGoreRibbon(a: any): 0 | 1;
    getCamera(): Camera;
    setScaleTarget(a: any): void;
    doZoom(a: any): void;
    setCameraPosition(): void;
    updateCameraPosition(a?: number): void;
    getCameraTargetPosition(a: any, b?: number): any;
    resetCameraMotion(): void;
    followLocalPlayerMotion(a: any, b: any, c?: number): void;
    updateCameraMotion /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    applyZIndex(a: any): void;
    applyDisplayZIndex /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateFrozenCamera(): void;
    update /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    centerCamera(): void;
    updateWorldFilterArea(): void;
    countShockwaveFilters(): number;
    addFilter(a: any): void;
    updateFilters(a: any, b?: number): void;
    removeFilter(a: any): void;
    onRightDown(): void;
    onRightUp(): void;
    onMouseDown(a: any): void;
    onMouseUp(a: any): void;
    onMouseMove(a: any): void;
    mousePositionFromNormalizedVector(a: any, b?: number): void;
    mousePositionFromEvent(a: any): void;
    isTouchEvent(a: any): boolean;
    onClear(): void;
    onFocus(): void;

    static bulletWeapons: any;
    static ElectricCorpseFrames: any;
    static predictedWeapons: Set<any>;}
declare namespace Canvas {
    var ZOMBIE_BACKGROUND_TRANSITION_MS: number;
    var OUTLINE_CHUNK_SIZE: number;
    var PLAYER_DRAW_DEPTH: number;
    var MAX_SIDE_SETTLE_MS: number;
    var BOLT_REPLAY_MS: number;
    var CAMERA_MOTION_TRAIL_SECONDS: number;
    var CAMERA_MOTION_MAX_PIXELS: number;
    var CAMERA_MOTION_RESPONSE: number;
    var TOUCH_AIM_LOOK_X: number;
    var TOUCH_AIM_LOOK_UP: number;
    var TOUCH_AIM_LOOK_DOWN: number;
    var CAMERA_MOTION_SNAP_PIXELS: number;
    var CAMERA_STANCE_FRAMES: number;
    var MAX_SHOCKWAVE_FILTERS: number;
    var MouseDownListener: (a: any) => void;
    var MouseUpListener: (a: any) => void;
    var BoundMouseDownListener: any;
    var BoundMouseUpListener: any;
    var BoundRightDownListener: any;
    var BoundRightUpListener: any;
    var EXPLOSION_ALL_BODY_PARTS_CHANCE: number;
    var EXPLOSION_BODY_PART_COUNT: number;
    var EXPLOSION_ADDITIONAL_BURN_CHANCE: number;
    var SLUDGE_CLUSTER_LIMIT: number;
    var SLUDGE_CLUSTER_SIZE: number;
    var BODY_CONNECTIONS: string[][];
    var ELECTRIC_CORPSE_ROUTE: string[];
    var LOOSE_CULL_MARGIN: number;
    var GORE_FADE_INTERVAL: number;
    var EXPLOSION_BURN_DECAY: number;
    var MAX_PROJECTILE_TRAIL_POOL_SIZE: number;
    var MAX_LIGHTNING_POOL_SIZE: number;
    var EFFECT_SNAPSHOT_FIELDS: string[];
}
declare var canvasevent: {};
/** @param {any} a @param {any} [b] */ declare function CanvasEvent(a: any, b?: any): void;
declare namespace CanvasEvent {
    var MOUSE_DOWN: string;
    var MOUSE_UP: string;
    var MOUSE_MOVE: string;
    var RIGHT_DOWN: string;
    var RIGHT_UP: string;
    var REQUEST_LOCAL_OBJECT: string;
    var SCALE: string;
}
declare var fastrope: {};
declare class FastRope extends PIXI.Mesh {
    points: any;
    autoUpdate: boolean;
    target: any;
    targetPosition: {
        x: number;
        y: number;
    };
    ttl: number;
    vy: number;
    vx: number;
    alphaDrop: number;
    delta: number;
    constructor(a: any, b: any, c?: any, d?: any, e?: any);
    update(a?: number): void;
    getTargetPosition(): any;
}
declare namespace FastRope {
    var TextureCache: {};
    var GetCachedTexture: (a: any) => any;
}
declare var blackcape: {};
declare class BlackCape extends FastRope {
    torsoAnchorPosition: {
        x: number;
        y: number;
    };
    attachmentPosition: {
        x: number;
        y: number;
    };
    proneRestDirection: {
        x: number;
        y: number;
    };
    targetScale: number;
    lastFacingSign: number;
    previousPoints: any;
    widthMultipliers: any;
    pointDynamics: any;
    windTime: number;
    windPhase: number;
    physicsCullPadding: number;
    physicsWasCulled: boolean;
    lastAttachmentPosition: {
        x: any;
        y: any;
    };
    constructor(a: any, b?: any);
    update(): void;
    updateOffscreen(): void;
    integrateCloth /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    installWidthDeformation(): void;
    updateWidthDynamics /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    getClothDamping /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    getMotionBlend /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
    solveClothConstraints(): void;
    reflectClothHorizontally(): void;
    getFacingSign(): -1 | 1;
    getAttachmentPosition(): {
        x: number;
        y: number;
    };
    getGravityMultiplier(a?: boolean): -1.25 | 0 | 1;
    isProne(): boolean;
    getProneRestDirection(): {
        x: number;
        y: number;
    };
    getPresentedCoordinate /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    getFrameScale(): number;
    getTorsoAnchorPosition(): {
        x: number;
        y: number;
    };
    static finiteOrZero(a: any): number;
    static clamp /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): number;
}
declare namespace BlackCape {
    var FX: {
        tex: string;
    };
    var ID: string;
    var IDLE_DAMPING: number;
    var MOVING_DAMPING: number;
    var FULL_MOTION_SPEED: number;
    var ATTACHMENT_MOTION_WEIGHT: number;
    var GRAVITY_RESPONSE: number;
    var MOVEMENT_WIND_RESPONSE: number;
    var VERTICAL_WIND_RESPONSE: number;
    var AMBIENT_WIND_STRENGTH: number;
    var AMBIENT_WIND_DETAIL: number;
    var IDLE_REARWARD_WIND: number;
    var IDLE_FORWARD_WIND_LIMIT: number;
    var FLUTTER_STRENGTH: number;
    var FLUTTER_FREQUENCY: number;
    var PRONE_WIND_SCALE: number;
    var PRONE_LAY_STIFFNESS: number;
    var ATTACHMENT_INERTIA: number;
    var BEND_STIFFNESS: number;
    var CONSTRAINT_ITERATIONS: number;
    var PHYSICS_CULL_PADDING: number;
    var MAX_ATTACHMENT_DELTA: number;
    var TELEPORT_DISTANCE: number;
    var MIN_FRAME_SCALE: number;
    var MAX_FRAME_SCALE: number;
    var MAX_AMBIENT_WIND: number;
    var IDLE_WIDTH_FLUTTER: number;
    var ACTIVE_WIDTH_FLUTTER: number;
    var WIDTH_FLUTTER_FREQUENCY: number;
    var WIDTH_FLUTTER_PHASE: number;
    var WIDTH_GUST_EXPANSION: number;
    var WIDTH_MOTION_NARROWING: number;
    var WIDTH_RESPONSE: number;
    var PRONE_WIDTH_RESPONSE: number;
    var MIN_WIDTH_SCALE: number;
    var MAX_WIDTH_SCALE: number;
    var VertexSource: string;
    var FragmentSource: string;
    var Program: PIXI.GlProgram;
    var GpuSource: string;
    var GpuProgram: PIXI.GpuProgram;
}
declare var bluecape: {};
declare class BlueCape extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace BlueCape {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var camocape: {};
declare class CamoCape extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace CamoCape {
    var FX: {
        tex: string;
    };
    var ID: string;
    var TEXTURE_WIDTH_SCALE: number;
}
declare var camocape_desert: {};
declare class CamoCapeDesert extends CamoCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace CamoCapeDesert {
    var FX: {
        tex: string;
        fallback: string;
    };
    var ID: string;
}
declare var camocape_jungle: {};
declare class CamoCapeJungle extends CamoCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace CamoCapeJungle {
    var FX: {
        tex: string;
        fallback: string;
    };
    var ID: string;
}
declare var camocape_snow: {};
declare class CamoCapeSnow extends CamoCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace CamoCapeSnow {
    var FX: {
        tex: string;
        fallback: string;
    };
    var ID: string;
}
declare var camocape_winter: {};
declare class CamoCapeWinter extends CamoCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace CamoCapeWinter {
    var FX: {
        tex: string;
        fallback: string;
    };
    var ID: string;
}
declare var cape_azure: {};
declare class CapeAzure extends CamoCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace CapeAzure {
    var FX: {
        tex: string;
        fallback: string;
    };
    var ID: string;
}
declare var cape_black: {};
declare class CapeBlack extends CamoCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace CapeBlack {
    var FX: {
        tex: string;
        fallback: string;
    };
    var ID: string;
}
declare var greencape: {};
declare class GreenCape extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace GreenCape {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var redcape: {};
declare class RedCape extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace RedCape {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var yellowcape: {};
declare class YellowCape extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace YellowCape {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var pinkcape: {};
declare class PinkCape extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace PinkCape {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var orangecape: {};
declare class OrangeCape extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace OrangeCape {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var splitcape: {};
declare class SplitCape extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace SplitCape {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var splitcape2: {};
declare class SplitCape2 extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace SplitCape2 {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var splitcape3: {};
declare class SplitCape3 extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace SplitCape3 {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var splitcape4: {};
declare class SplitCape4 extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace SplitCape4 {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var splitcape5: {};
declare class SplitCape5 extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace SplitCape5 {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var redcapecenturion: {};
declare class RedCapeCenturion extends BlackCape {
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace RedCapeCenturion {
    var FX: {
        tex: string;
    };
    var ID: string;
}
declare var extra: {};
declare class Extra {
    constructor();
}
declare namespace Extra {
    var _o: {
        blackcape: typeof BlackCape;
        greencape: typeof GreenCape;
        redcape: typeof RedCape;
        yellowcape: typeof YellowCape;
        bluecape: typeof BlueCape;
        pinkcape: typeof PinkCape;
        orangecape: typeof OrangeCape;
        camocape: typeof CamoCape;
        camocape_jungle: typeof CamoCapeJungle;
        camocape_winter: typeof CamoCapeWinter;
        camocape_desert: typeof CamoCapeDesert;
        camocape_snow: typeof CamoCapeSnow;
        cape_black: typeof CapeBlack;
        cape_azure: typeof CapeAzure;
        splitcape: typeof SplitCape;
        splitcape2: typeof SplitCape2;
        splitcape3: typeof SplitCape3;
        splitcape4: typeof SplitCape4;
        splitcape5: typeof SplitCape5;
        redcape_centurion: typeof RedCapeCenturion;
    };
    export { _o as Map };
}
declare var burningeyes: {};
declare class BurningEyes extends BurningFire {
    fit: any;
    static Supports(a: any): boolean;
    constructor(a: any, b?: any);
    locate(a: any): void;
    writeCores /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
}
declare namespace BurningEyes {
    var Shape: {
        halo: number;
        haloX: number;
        haloY: number;
        embers: number;
        spread: number;
        cores: number;
        tongues: {
            x: number;
            y: number;
            length: number;
            width: number;
            lean: number;
            root: number;
            frame: number;
            rate: number;
            offset: number;
        }[];
    };
    var DefaultFit: {
        x: number;
        y: number;
        w: number;
        a: number;
    };
    var HeadFit: {
        head: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_cobalt: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_current: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_deadbolt: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_graveyard_shift: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_hair_short: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_hardcase: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_hornet: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_marrow_rot: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_pitfighter: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_private: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_recruit: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_recruit3: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_recruit4: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_recruit5: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_recruit6: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_redberet: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_redline: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_relay: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_riveter: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_sandstorm: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_scrapjack: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_ultraviolet: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_vex: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_whiteout: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_striker: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_vanguard: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_viridian: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_ninja: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_afro: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_bachelor: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_conan: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_crest: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_curly: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_dreads: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_faux: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_frizzy: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_goku: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_lazy: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_long: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_messy: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_pony: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_pony2: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_punk: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_santa: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_short: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_slick: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_spikes: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_straight: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_surfer: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_tail: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
        head_zulu_wild: {
            x: number;
            y: number;
            w: number;
            a: number;
        };
    };
}
declare var facefireeyes: {};
declare class FaceFireEyes extends PIXI.Sprite {
    target: any;
    trail: any;
    emitter: any;
    constructor(a: any);
    update(a: any): void;
}
declare namespace FaceFireEyes {
    var ID: string;
}
declare var faceredfireeyes: {};
declare class FaceRedFireEyes extends PIXI.Sprite {
    target: any;
    trail1: any;
    trail2: any;
    emitter1: any;
    emitter2: any;
    emitter: any[];
    constructor(a: any);
    update(a: any): void;
}
declare namespace FaceRedFireEyes {
    var ID: string;
}
declare var facegreenfireeyes: {};
declare class FaceGreenFireEyes extends PIXI.Sprite {
    target: any;
    trail1: any;
    trail2: any;
    emitter1: any;
    emitter2: any;
    emitter: any[];
    constructor(a: any);
    update(a: any): void;
}
declare namespace FaceGreenFireEyes {
    var ID: string;
}
declare var facebluefireeyes: {};
declare class FaceBlueFireEyes extends PIXI.Sprite {
    target: any;
    trail1: any;
    trail2: any;
    emitter1: any;
    emitter2: any;
    emitter: any[];
    constructor(a: any);
    update(a: any): void;
}
declare namespace FaceBlueFireEyes {
    var ID: string;
}
declare var faceyellowfireeyes: {};
declare class FaceYellowFireEyes extends PIXI.Sprite {
    target: any;
    trail1: any;
    trail2: any;
    emitter1: any;
    emitter2: any;
    emitter: any[];
    constructor(a: any);
    update(a: any): void;
}
declare namespace FaceYellowFireEyes {
    var ID: string;
}
declare var facepinkfireeyes: {};
declare class FacePinkFireEyes extends PIXI.Sprite {
    target: any;
    trail1: any;
    trail2: any;
    emitter1: any;
    emitter2: any;
    emitter: any[];
    constructor(a: any);
    update(a: any): void;
}
declare namespace FacePinkFireEyes {
    var ID: string;
}
declare var faceorangefireeyes: {};
declare class FaceOrangeFireEyes extends PIXI.Sprite {
    target: any;
    trail1: any;
    trail2: any;
    emitter1: any;
    emitter2: any;
    emitter: any[];
    constructor(a: any);
    update(a: any): void;
}
declare namespace FaceOrangeFireEyes {
    var ID: string;
}
declare var customface: {};
declare class CustomFace extends PIXI.Sprite {
    constructor();
    update(): void;
}
declare namespace CustomFace {
    var _p: {
        fireeyes: typeof FaceFireEyes;
        fireeyesred: typeof FaceRedFireEyes;
        fireeyesgreen: typeof FaceGreenFireEyes;
        fireeyesblue: typeof FaceBlueFireEyes;
        fireeyesyellow: typeof FaceYellowFireEyes;
        fireeyespink: typeof FacePinkFireEyes;
        fireeyesorange: typeof FaceOrangeFireEyes;
    };
    export { _p as Map };
}
declare var thirdeye: {};
declare class ThirdEye extends BurningFire {
    fit: any;
    constructor(a: any, b?: any);
    locate(a: any): void;
    writeCores /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
}
declare namespace ThirdEye {
    var LENGTH: number;
    var ANGLE: number;
    var Shape: {
        halo: number;
        haloX: number;
        haloY: number;
        embers: number;
        spread: number;
        cores: number;
        tongues: {
            x: number;
            y: number;
            length: number;
            width: number;
            lean: number;
            root: number;
            frame: number;
            rate: number;
            offset: number;
        }[];
    };
    var Foreheads: {
        head: {
            x: number;
            y: number;
        };
        head_cobalt: {
            x: number;
            y: number;
        };
        head_current: {
            x: number;
            y: number;
        };
        head_deadbolt: {
            x: number;
            y: number;
        };
        head_graveyard_shift: {
            x: number;
            y: number;
        };
        head_hair_short: {
            x: number;
            y: number;
        };
        head_hardcase: {
            x: number;
            y: number;
        };
        head_hornet: {
            x: number;
            y: number;
        };
        head_marrow_rot: {
            x: number;
            y: number;
        };
        head_pitfighter: {
            x: number;
            y: number;
        };
        head_private: {
            x: number;
            y: number;
        };
        head_recruit: {
            x: number;
            y: number;
        };
        head_recruit3: {
            x: number;
            y: number;
        };
        head_recruit4: {
            x: number;
            y: number;
        };
        head_recruit5: {
            x: number;
            y: number;
        };
        head_recruit6: {
            x: number;
            y: number;
        };
        head_redberet: {
            x: number;
            y: number;
        };
        head_redline: {
            x: number;
            y: number;
        };
        head_relay: {
            x: number;
            y: number;
        };
        head_riveter: {
            x: number;
            y: number;
        };
        head_sandstorm: {
            x: number;
            y: number;
        };
        head_scrapjack: {
            x: number;
            y: number;
        };
        head_ultraviolet: {
            x: number;
            y: number;
        };
        head_vex: {
            x: number;
            y: number;
        };
        head_whiteout: {
            x: number;
            y: number;
        };
        head_striker: {
            x: number;
            y: number;
        };
        head_vanguard: {
            x: number;
            y: number;
        };
        head_viridian: {
            x: number;
            y: number;
        };
        head_ninja: {
            x: number;
            y: number;
        };
        head_zulu_afro: {
            x: number;
            y: number;
        };
        head_zulu_bachelor: {
            x: number;
            y: number;
        };
        head_zulu_conan: {
            x: number;
            y: number;
        };
        head_zulu_crest: {
            x: number;
            y: number;
        };
        head_zulu_curly: {
            x: number;
            y: number;
        };
        head_zulu_dreads: {
            x: number;
            y: number;
        };
        head_zulu_faux: {
            x: number;
            y: number;
        };
        head_zulu_frizzy: {
            x: number;
            y: number;
        };
        head_zulu_goku: {
            x: number;
            y: number;
        };
        head_zulu_lazy: {
            x: number;
            y: number;
        };
        head_zulu_long: {
            x: number;
            y: number;
        };
        head_zulu_messy: {
            x: number;
            y: number;
        };
        head_zulu_pony: {
            x: number;
            y: number;
        };
        head_zulu_pony2: {
            x: number;
            y: number;
        };
        head_zulu_punk: {
            x: number;
            y: number;
        };
        head_zulu_santa: {
            x: number;
            y: number;
        };
        head_zulu_short: {
            x: number;
            y: number;
        };
        head_zulu_slick: {
            x: number;
            y: number;
        };
        head_zulu_spikes: {
            x: number;
            y: number;
        };
        head_zulu_straight: {
            x: number;
            y: number;
        };
        head_zulu_surfer: {
            x: number;
            y: number;
        };
        head_zulu_tail: {
            x: number;
            y: number;
        };
        head_zulu_wild: {
            x: number;
            y: number;
        };
    };
}
declare var headeffect: {};
declare class HeadEffect {
    static Create /** @param {any} a @param {any} [b] */(a: any, b?: any): ThirdEye | null;
}
declare var bandanarope: {};
declare class BandanaRope extends PIXI.MeshRope {
    target: any;
    headAnchorPosition: {
        x: number;
        y: number;
    };
    ttl: number;
    alphaDrop: number;
    vy: number;
    vx: number;
    delta: number;
    points: any;
    widthMultipliers: number[];
    physicsWasCulled: boolean | undefined;
    constructor(a: any, b?: any);
    update(a?: number): void;
    getHeadAnchorPosition(): {
        x: number;
        y: number;
    };
    updateOffscreen(): void;
}
declare namespace BandanaRope {
    var FX: any;
}
declare var bullettrailrope: {};
declare class BulletTrailRope extends PIXI.MeshRope {
    target: any;
    ttl: number;
    alphaDrop: number;
    vy: number;
    vx: number;
    delta: number;
    points: any;
    constructor(a: any, b?: any);
    update(): void;
}
declare namespace BulletTrailRope {
    var FX: any;
}
declare var shockrifletailrope: {};
declare class ShockRifleTailRope extends PIXI.MeshRope {
    target: any;
    points: any;
    targetPosition: {
        x: number;
        y: number;
    };
    simulationPoints: any;
    shakeOffsets: Float32Array<any>;
    shakeEnvelopes: any;
    ttl: number;
    alphaDrop: number;
    eventMode: string;
    renderAboveTarget: boolean;
    burst: any;
    constructor(a: any, b?: any);
    getTargetPosition(): {
        x: number;
        y: number;
    };
    setRopeWidth(a: any): void;
    initializeTrail(): void;
    update(a?: number): void;
    onTargetRemoved(): void;
}
declare namespace ShockRifleTailRope {
    var POINT_COUNT: number;
    var NODE_SPACING: number;
    var FOLLOW_STRENGTH: number;
    var SHAKE_AMOUNT: number;
    var SHAKE_RESPONSE: number;
    var WIDTH_SCALE: number;
    var FADE_TICKS: number;
    var FX: {
        tex: string;
    };
}
/** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] @param {any} [h] @param {any} [k] @param {any} [l] @param {any} [m] */ declare function ParticleEmitter(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any, k?: any, l?: any, m?: any): void;
declare function AnchorBase(): void;
declare var basesprite: {};
declare class BaseSprite extends PIXI.Container {
    go: any;
    bounds: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    graphicsBuilt: boolean;
    eventMode: string;
    interactiveChildren: boolean;
    constructor(a: any);
    update(): void;
    updateGraphics(): void;
    constructTexturedMesh(a: any): void;
    addTexturedMesh /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    constructPaintedFaces /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    constructPolyMesh /** @param {any} a @param {any} [c] @param {any} [d] */(a: any, b?: number[], c?: any, d?: any): any;
    constructRectMesh /** @param {any} a @param {any} [c] @param {any} [d] */(a: any, b?: number[], c?: any, d?: any): any;
    constructCircleMesh /** @param {any} a @param {any} [c] @param {any} [d] */(a: any, b?: number[], c?: any, d?: any): any;
    constructColoredMesh(a: any): void;

    static SurfacePrograms: any;}
declare namespace BaseSprite {
    var MeshIDMap: any;
    var DefaultUVs: number[];
    var CreateColoredShapeMesh: (a: any, b?: any, c?: any, d?: any, e?: any, f?: any) => any;
    var MeshIDGroups: any[];
    var TextureIDMap: any[];
    var ColorMap: any[];
    var NormalizeTintColor: (a: any) => any;
    var GetTintColor: (a: any) => number;
    var NormalizeVertexColorCode: (a: any) => any;
    var GetVertexColor: (a: any, b?: any) => any;
    var BasicShaderCache: WeakMap<WeakKey, any>;
    var MeshTextureCache: WeakMap<WeakKey, any>;
    var GetMeshTexture: (a: any) => any;
    var GetBasicShader: (a: any, b?: any, c?: any) => any;
    var Create: (a: any) => any[] | BaseSprite | PIXI.Mesh<PIXI.Geometry, any> | null;
    var CreateMesh: (a: any) => any[] | PIXI.Mesh<PIXI.Geometry, any>;
    var MergeVertices: (a: any, b?: any, c?: any, d?: any) => {
        vertices: any[];
        uvs: any[];
        indices: any[];
        colors: any[];
    };
    var CreateIndexData: (a: any) => Uint32Array<any>;
    var CreateGroupedMesh: (a: any, b?: any) => PIXI.Mesh<PIXI.Geometry, PIXI.Shader>;
    var ShaderCache: {};
    var PackStaticFills: (a: any, b?: boolean) => {
        xy: any;
        uv: number;
        colors: number;
        triangles: number;
    };
    var CombineStaticFills: (a: any) => () => void;
    var FillBatch: {
        new (a: any): {
            attributes: {
                aVertexPosition: PIXI.Buffer;
                aUvs: PIXI.Buffer;
                aColor: PIXI.Buffer;
            };
            x: any;
            y: any;
            free: any[];
            draw(a: any, b?: any, c?: any): void;
            release(a: any): void;
            destroy(): void;
        };
    };
    var GetRotatedRectangleVertices: (a: any, b?: any) => ({
        x: any;
        y: number;
    } | {
        x: number;
        y: any;
    })[];
    var ExtractOutline: (a: any) => any[];
    var ColoredVertexSource: string;
    var ColoredFragmentSource: string;
    var DefaultColor: number[];
    var Program: PIXI.GlProgram;
    var TransformVertexSource: string;
    var TransformFragmentSource: string;
    var TransformProgram: PIXI.GlProgram;
    var FluidVertexSource: string;
    var FluidFragmentSource: string;
    var FluidProgram: PIXI.GlProgram;
    var UVTranslateFragmentSource: string;
    var UVRotateFragmentSource: string;
    var UVTranslateProgram: PIXI.GlProgram;
    var TransformUVTranslateProgram: PIXI.GlProgram;
    var UVRotateProgram: PIXI.GlProgram;
    var TransformUVRotateProgram: PIXI.GlProgram;
    var GpuHeader: string;
    var CreateGpuProgram: (a: any, b?: any) => PIXI.GpuProgram;
    var GpuSource: string;
    var TransformGpuSource: string;
    var FluidGpuSource: string;
    var UVTranslateGpuSource: string;
    var TransformUVTranslateGpuSource: string;
    var UVRotateGpuSource: string;
    var TransformUVRotateGpuSource: string;
    var GpuProgram: PIXI.GpuProgram;
    var TransformGpuProgram: PIXI.GpuProgram;
    var FluidGpuProgram: PIXI.GpuProgram;
    var UVTranslateGpuProgram: PIXI.GpuProgram;
    var TransformUVTranslateGpuProgram: PIXI.GpuProgram;
    var UVRotateGpuProgram: PIXI.GpuProgram;
    var TransformUVRotateGpuProgram: PIXI.GpuProgram;
    var CollectSurfaceEffects: (a: any, b?: any) => void;
    var SurfaceNumber: (a: any, b?: any, c?: any, d?: any) => any;
    var SyncSurfaceAnchors: (a: any) => void;
    var CreateSurfaceShader: (a: any, b?: any, c?: any, d?: any) => PIXI.Shader;
    var InitSurfacePrograms: () => void;
}
declare class GoldSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class BallSprite extends PIXI.Sprite {
    charge: number;
    heldLeft: boolean;
    chargeCount: number;
    recharging: boolean;
    constructor();
    pointLeft(): void;
    pointRight(): void;
    setHeldScale(a: any): void;
    advanceCharge /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setAmmoState(a: any): void;
    animate(a: any): void;
    init(): void;
}
declare class FlagSprite extends PIXI.Sprite {
    flagPole: PIXI.Sprite;
    cloth: string;
    verts: number[];
    mesh: PIXI.MeshSimple;
    p2v: {
        x: number;
        y: number;
    };
    p3v: {
        x: number;
        y: number;
    };
    p2: {
        x: number;
        y: number;
    };
    p3: {
        x: number;
        y: number;
    };
    flagStretch: number;
    time: number;
    d0s: number;
    a0s: number;
    d1s: number;
    a1s: number;
    constructor(a: any);
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(a: any): void;
    constructMesh(): PIXI.MeshSimple;
}
declare class AK47AmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class BarrettAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class ChainsawAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class ClusterNadeBoxSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class DesertEagleAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class FlameThrowerAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class HealthBoxSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class LaserGunAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class LinkGunAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class MAC10AmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class MinigunAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class NadeBoxSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class NadeLauncherAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class PulseGunAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class RifleAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class RPGAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class ShockRifleAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class ShotgunAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class ShurikenBoxSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class SMGAmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class SnowballBoxSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class X75AmmoSprite extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class AK47Sprite extends PIXI.Sprite {
    reloadClipOrigin: PIXI.Point;
    clipDiscarded: boolean;
    reloading: boolean;
    hasClip: boolean;
    loadedTexture: PIXI.Texture<PIXI.TextureSource<any>>;
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    customTexture: any;
    reloadStartedAt: number | undefined;
    constructor(a?: {});
    pointLeft(): void;
    setAmmoState(a: any): void;
    getEmptyTexture(): any;
    setCustomTexture(a: any): boolean;
    setReloading(a: any, b?: boolean): void;
    updateReload(a: any): void;
    presentReload(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare var annihilatorsprite: {};
declare class AnnihilatorSprite extends PIXI.Container {
    launcher: PIXI.Sprite;
    anchor: PIXI.ObservablePoint;
    secondaryAnchor: {
        x: number;
        y: number;
    };
    socket: PIXI.Graphics;
    nose: AnnihilatorRocketSprite;
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    constructor(a?: {});
    get texture(): PIXI.Texture<PIXI.TextureSource<any>>;
    set texture(a: PIXI.Texture<PIXI.TextureSource<any>>);
    onAnchorChanged(): void;
    setCarryScale(a: any): void;
    setAmmoState(a: any): void;
    pointLeft(): void;
    pointRight(): void;
}
declare namespace AnnihilatorSprite {
    var HELD_SCALE: number;
    var WORLD_SCALE: number;
}
declare class AnnihilatorRocketSprite extends PIXI.Container {
    fullWidth: any;
    constructor(a: any, b?: boolean);
    setRocketWidth(a: any): void;
    static createHazardMark(): PIXI.GraphicsContext;

    static hazardMark: any;}
declare namespace AnnihilatorRocketSprite {
    var FLIGHT_WIDTH: number;
}
declare class AnnihilatorAmmoSprite extends AnnihilatorRocketSprite {
    constructor();
}
declare class AnnihilatorMissileSprite extends AnnihilatorRocketSprite {
    constructor();
    animate(a: any): void;
}
declare class BarrettSprite extends MagazineWeaponSprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    nextSmokeAt: number | undefined;
    smokeStartedAt: number | undefined;
    constructor(a?: {}, b?: string, c?: number);
    pointLeft(): void;
    pointRight(): void;
    onFired(): void;
    updateReload(a: any): void;
    animate(a: any): void;
    init(): void;
}
declare class DragunovSprite extends BarrettSprite {
    constructor(a?: {});
}
declare class BoomerangGunSprite extends PIXI.Sprite {
    activeTexture: any;
    customTexture: string | null;
    secondaryScale: {
        x: number;
        y: number;
    };
    secondaryAnchor: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    constructor();
    animate(a: any): void;
    pointLeft(): void;
    pointRight(): void;
    init(): void;
    onUse(): void;
    animateReload(): void;
    stopReloadAnimation(): void;
    resolveTexture(a: any): any;
    setCustomTexture(a: any): boolean;
}
declare class BowSprite extends PIXI.Sprite {
    activeTexture: string;
    customTexture: string | null;
    frame: number;
    customOffset: boolean;
    secondaryRotation: number;
    secondaryAnchor: {
        x: number;
        y: number;
    };
    secondaryScale: {
        x: number;
        y: number;
    };
    stretchedHoldingArm: boolean;
    animateWhenUsing: boolean;
    holdingGrip: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    gearArmOffsetAnimating: {
        x: number;
        y: number;
    };
    usageFrame: number | undefined;
    constructor();
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    animateUsage(a?: boolean): void;
    advanceUsage(): void;
    presentUsage(a?: boolean): void;
    applyDefaultTexture(): void;
    presentDefaultTexture(): void;
    resetUsage(): void;
    resolveTexture(a: any): any;
    setCustomTexture(a: any): boolean;
    init(): void;
}
declare namespace BowSprite {
    var Textures: number[];
    var Anchor: {
        x: number;
        y: number;
    }[];
}
declare class CarbineSprite extends MagazineWeaponSprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    secondaryRotation: number;
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class ChainsawSprite extends PIXI.Sprite {
    gore: PIXI.Sprite;
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    onRequestCreateEffect: any;
    go: any;
    effectAccumulator: number;
    count: number;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
    setGore(a: any): void;
    syncGoreAnchor(): void;
    onAnchorChanged(): void;
    onUse(): void;
}
declare class DeagleSprite extends PIXI.Container {
    anchor: PIXI.Point;
    pistolGrip: boolean;
    dual: boolean;
    gearArmOffset: {
        x: number;
        y: number;
    };
    secondaryRotation: number;
    reloadClipOrigin: PIXI.Point;
    loadedTexture: any;
    emptyTexture: any;
    clipEffect: any;
    missingClip: boolean;
    clipsDiscarded: number;
    pistols: PIXI.Sprite[];
    handAnchors: {
        muzzle: PIXI.Sprite;
        eject: PIXI.Container<PIXI.ContainerChild>;
    }[];
    activeHand: number;
    fireAnchor: PIXI.Sprite;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    customTexture: any;
    reloadStartedAt: number | undefined;
    _reloading: any;
    constructor(a?: boolean);
    onAnchorChanged(): void;
    setCustomTexture(a: any): boolean;
    selectHand(a: any): void;
    set reloading(a: any);
    setReloading(a: any, b?: boolean): void;
    presentReload(): void;
    applyMagazineTextures(): void;
    updateReload(a: any): void;
    get reloading(): any;
    reloadAmount(a: any): number;
    getHeldGunPose /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    setHeld(): void;
    setFacing(a: any): void;
    pointLeft(): void;
    pointRight(): void;
    updateHandAnchors(a: any): void;
    onUse(a?: number): void;
    animate(a: any): void;
    init(): void;
}
declare class DesertEagleSprite extends PIXI.Sprite {
    secondaryRotation: number;
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    constructor();
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class FistSprite extends PIXI.Sprite {
    constructor();
    pointLeft(): void;
    pointRight(): void;
}
declare class FlakstormSprite extends MagazineWeaponSprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    smokeStartedAt: number;
    nextSmokeAt: number;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    onFired(): void;
    updateReload(a: any): void;
    animate(a: any): void;
    init(): void;
}
declare namespace FlakstormSprite {
    var SCALE: number;
    var RELOAD_MS: number;
}
declare class FlameThrowerSprite extends MagazineWeaponSprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare var grapplegunsprite: {};
declare class GrappleGunSprite extends PIXI.Sprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    gearArmOffset: {
        x: number;
        y: number;
    };
    symmetricGearArmGrip: boolean;
    supportHandGrip: {
        x: number;
        y: number;
    };
    deployed: boolean;
    constructor();
    pointLeft(): void;
    pointRight(): void;
    setDeployed(a: any): void;
    onAnchorChanged(): void;
    animate(a: any): void;
    init(): void;
}
declare namespace GrappleGunSprite {
    var PIVOT: {
        x: number;
        y: number;
    };
    var MUZZLE: {
        x: number;
        y: number;
    };
}
declare class LaserGunSprite extends MagazineWeaponSprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class LinkGunSprite extends PIXI.Sprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    beam: PIXI.Container<PIXI.ContainerChild> | undefined;
    beamGlow: PIXI.Graphics | undefined;
    beamCore: PIXI.Graphics | undefined;
    beamBounds: PIXI.Bounds | undefined;
    beamFrame: number | undefined;
    constructor(a?: {});
    static createBeamFrames(): void;
    updateBeam(a: any): void;
    positionBeam(): void;
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
    onUse(): void;

    static BeamFrames: any;
    static CoreFrames: any;}
declare class M60Sprite extends MagazineWeaponSprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    drift: number;
    lastFiredTime: number;
    used: boolean;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    onUse(): void;
    updateDrift(a: any): void;
    init(): void;
}
declare class MAC10Sprite extends MagazineWeaponSprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    proneOffset: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    constructor(a?: {});
    pointLeft(): void;
    setCustomTexture(a: any): boolean;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class MinigunSprite extends MagazineWeaponSprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class NadeLauncherSprite extends PIXI.Sprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    symmetricGearArmGrip: boolean;
    reloading: boolean;
    reloadDuration: any;
    spentShell: boolean;
    shellEjected: boolean | undefined;
    reloadStartedAt: number | undefined;
    reloadBarrel: PIXI.Sprite | undefined;
    customTexture: any;
    breechAngle: number | undefined;
    simulationEjectionPoint: {} | undefined;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    onFired(): void;
    setReloading(a: any, b?: boolean): void;
    prepareBreech(): boolean;
    setBreechAngle(a: any): void;
    setCustomTexture(a: any): boolean;
    onAnchorChanged(): void;
    updateReload(a: any): void;
    presentReload(): void;
    getSimulationAnchor(a: any): any;
    animate(a: any): void;
    init(): void;
}
declare class PulseGunSprite extends MagazineWeaponSprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class RifleSprite extends MagazineWeaponSprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    crouchOffsetY: number;
    symmetricGearArmGrip: boolean;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class RocketLauncherSprite extends PIXI.Sprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    secondaryAnchor: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    constructor();
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class RPGSprite extends PIXI.Sprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    constructor();
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare var sawedoffsprite: {};
declare class SawedOffSprite extends PIXI.Sprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    gearArmOffset: {
        x: number;
        y: number;
    };
    symmetricGearArmGrip: boolean;
    supportHandGrip: {
        x: number;
        y: number;
    };
    reloadDuration: any;
    reloading: boolean;
    smokeUntil: number;
    breechAngle: number;
    spentShells: number;
    muzzlePoint: {
        x: number;
        y: number;
    };
    breechPoint: {
        x: number;
        y: number;
    };
    nextSmokeAt: number | undefined;
    reloadStartedAt: number | undefined;
    shellsEjected: boolean | undefined;
    shellsToEject: any;
    barrel: PIXI.Sprite | undefined;
    constructor();
    pointLeft(): void;
    pointRight(): void;
    onFired(): void;
    setAmmoState(a: any): void;
    setReloading(a: any, b?: boolean, c?: any): void;
    updateReload(a: any): void;
    prepareBarrel(): void;
    presentReload(): void;
    getSimulationAnchor(a: any): any;
    onAnchorChanged(): void;
    animate(a: any): void;
    init(): void;
}
declare namespace SawedOffSprite {
    var HINGE_X: number;
    var HINGE_Y: number;
}
declare class ShockRifleSprite extends MagazineWeaponSprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class ShotgunSprite extends PIXI.Sprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    symmetricGearArmGrip: boolean;
    supportHandGrip: {
        x: number;
        y: number;
    };
    constructor();
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class SludgerSprite extends PIXI.Sprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    glow: PIXI.Sprite;
    chargeGlob: PIXI.Sprite;
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    chargeStarted: any;
    reloading: boolean;
    reloadStartedAt: number;
    firedAt: number;
    phase: number;
    constructor(a: any);
    onAnchorChanged(): void;
    pointLeft(): void;
    pointRight(): void;
    setReloading(a: any): void;
    onFired(): void;
    getGooLevel(): number;
    getCharge(): number;
    updateGlow(): void;
    updateReload(a: any): void;
    animate(a: any): void;
    init(): void;
}
declare namespace SludgerSprite {
    var SIZE: {
        w: number;
        h: number;
    };
    var PIVOT: {
        x: number;
        y: number;
    };
    var MUZZLE: {
        x: number;
        y: number;
    };
    var SCALE: number;
    var CHARGE_MS: number;
    var RELOAD_MS: number;
    var CHARGE_MIN_DIAMETER: number;
    var CHARGE_MAX_DIAMETER: number;
}
declare class SubmachineGunSprite extends MagazineWeaponSprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class UziSprite extends MagazineWeaponSprite {
    secondaryScale: {
        x: number;
        y: number;
    };
    secondaryAnchor: {
        x: number;
        y: number;
    };
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    gearArmOffset: {
        x: number;
        y: number;
    };
    fixedGearArmGrip: boolean;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare class X75Sprite extends MagazineWeaponSprite {
    fireAnchor: PIXI.Container<PIXI.ContainerChild>;
    ejectionAnchor: PIXI.Container<PIXI.ContainerChild>;
    constructor(a?: {});
    pointLeft(): void;
    pointRight(): void;
    animate(a: any): void;
    init(): void;
}
declare var Prefabs: {
    HEAD_SPRITE: string;
    TORSO_UPPER_SPRITE: string;
    TORSO_LOWER_SPRITE: string;
    ARM_LEFTUPPER_SPRITE: string;
    ARM_LEFTLOWER_SPRITE: string;
    ARM_RIGHTUPPER_SPRITE: string;
    ARM_RIGHTLOWER_SPRITE: string;
    LEG_LEFTUPPER_SPRITE: string;
    LEG_LEFTLOWER_SPRITE: string;
    LEG_RIGHTUPPER_SPRITE: string;
    LEG_RIGHTLOWER_SPRITE: string;
    ZOMBIE_HEAD_SPRITE: string;
    ZOMBIE_TORSO_UPPER_SPRITE: string;
    ZOMBIE_TORSO_LOWER_SPRITE: string;
    ZOMBIE_ARM_LEFTUPPER_SPRITE: string;
    ZOMBIE_ARM_LEFTLOWER_SPRITE: string;
    ZOMBIE_ARM_RIGHTUPPER_SPRITE: string;
    ZOMBIE_ARM_RIGHTLOWER_SPRITE: string;
    ZOMBIE_LEG_LEFTUPPER_SPRITE: string;
    ZOMBIE_LEG_LEFTLOWER_SPRITE: string;
    ZOMBIE_LEG_RIGHTUPPER_SPRITE: string;
    ZOMBIE_LEG_RIGHTLOWER_SPRITE: string;
    TINYSHRAPNEL: string;
    LINE_SPRITE: string;
    CIRCLE_SPRITE: string;
    RECTANGLE_SPRITE: string;
};
declare class GhostSprite extends PIXI.Sprite {
    trail: TrailSprite;
    nade: PIXI.Sprite;
    frame: number;
    constructor();
    animate(a: any): void;
}
declare class CircleSprite extends PIXI.Sprite {
    constructor(a: any);
}
declare class LineSprite extends PIXI.Sprite {
    constructor(a: any);
}
declare class GhostBotDebrisSprite1 extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
}
declare class GhostBotDebrisSprite2 extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
}
declare class GhostBotDebrisSprite3 extends PIXI.Sprite {
    constructor();
    animate(a: any): void;
}
declare class TinyShrapnelSprite extends PIXI.Sprite {
    vr: number;
    constructor();
    animate(a: any): void;
}
declare namespace TinyShrapnelSprite {
    var TEXTURE: any;
}
declare class TrailSprite extends PIXI.Sprite {
    constructor();
}
declare class AK47BulletSprite extends PIXI.Sprite {
    frame: number;
    revealFrame: number;
    constructor();
    animate(a: any): void;
}
declare class ArrowSprite extends PIXI.Sprite {
    lastRotation: number;
    currentRotation: number;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class BarrettBulletSprite extends PIXI.Sprite {
    frame: number;
    revealFrame: number;
    constructor();
    animate(a: any): void;
}
declare class BoomerangSprite extends PIXI.Sprite {
    frame: number;
    glow: PIXI.Sprite;
    r: number;
    teamTintInitialized: boolean | undefined;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare namespace BoomerangSprite {
    var TEXTURE: any;
}
declare class CarbineBulletSprite extends PIXI.Sprite {
    frame: number;
    revealFrame: number;
    constructor();
    animate(a: any): void;
}
declare class DesertEagleBulletSprite extends PIXI.Sprite {
    frame: number;
    constructor();
    animate(a: any): void;
}
declare class FlakShellSprite extends PIXI.Sprite {
    frame: number;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class FlakShrapnelSprite extends PIXI.Sprite {
    phase: number;
    frame: number;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare namespace FlakShrapnelSprite {
    var SCALE: number;
}
declare class FlameThrowerLiquidSprite extends PIXI.Sprite {
    constructor();
    init(): void;
}
declare class GhostLaserSprite extends PIXI.Sprite {
    frame: number;
    constructor();
    animate(a: any): void;
}
declare class LaserGunBulletSprite extends PIXI.Sprite {
    frame: number;
    revealFrame: number;
    launchX: number | undefined;
    launchY: number | undefined;
    constructor();
    animate(a: any): void;
    init(): void;
    static getTexture(): any;
}
declare namespace LaserGunBulletSprite {
    var WIDTH: number;
    var MIN_LENGTH: number;
    var MAX_LENGTH: number;
    var LENGTH_PER_SPEED: number;
    var boltTexture: any;
}
declare class LauncherNadeSprite extends PIXI.Sprite {
    frame: number;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare namespace LauncherNadeSprite {
    var TEXTURE: any;
}
declare class M60BulletSprite extends PIXI.Sprite {
    frame: number;
    revealFrame: number;
    constructor();
    animate(a: any): void;
}
declare class MAC10BulletSprite extends PIXI.Sprite {
    frame: number;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class MinigunBulletSprite extends PIXI.Sprite {
    frame: number;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class PulseGunBulletSprite extends PIXI.Sprite {
    frame: number;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare class RifleBulletSprite extends PIXI.Sprite {
    frame: number;
    revealFrame: number;
    constructor();
    animate(a: any): void;
}
declare class RLRocketSprite extends PIXI.Sprite {
    frame: number;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare namespace RLRocketSprite {
    var TEXTURE: any;
}
declare class RPGRocketSprite extends PIXI.Sprite {
    graphic: PIXI.Sprite;
    frame: number | undefined;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare namespace RPGRocketSprite {
    var TEXTURE: any;
}
declare class ShockRifleBulletSprite extends PIXI.Container {
    teamGlow: PIXI.Sprite;
    whiteCore: PIXI.Sprite;
    frame: number;
    teamTintInitialized: boolean | undefined;
    constructor();
    animate(a: any): void;
}
declare class ShotgunPelletSprite extends PIXI.Sprite {
    frame: number;
    revealFrame: number;
    constructor();
    animate(a: any): void;
}
declare class SawedOffPelletSprite extends ShotgunPelletSprite {
    constructor();
}
declare class SludgeGlobSprite extends PIXI.Mesh {
    radius: any;
    baseScale: number;
    frame: number;
    landing: {
        x: any;
        y: any;
        nx: any;
        ny: any;
        fromX: number;
        fromY: number;
        travel: number;
        squash: number;
        hold: number;
        fade: number;
        final: boolean;
        flightRotation: number;
    } | null;
    flowing: boolean | undefined;
    constructor(a?: {});
    static createGeometry(a: any): PIXI.MeshGeometry;
    flow(): void;
    land(a: any, b: any, c: any, d: any, e?: boolean): void;
    updateLanding(a: any): boolean;
    animate(a: any): void;
    init(): void;

    static flightGeometry: any;
    static splatGeometry: any;}
declare namespace SludgeGlobSprite {
    var BALL_DIAMETER: number;
    var ALPHA: number;
    var ROUND_SPEED: number;
    var TRAVEL_TICKS: number;
    var SQUASH_TICKS: number;
    var FADE_TICKS: number;
    var HOLD_TICKS: number;
}
declare class SludgePuddleSprite extends PIXI.Container {
    radius: any;
    lifetime: any;
    surfaceRotation: number;
    splatTexture: any;
    splat: PIXI.Sprite;
    baseScale: number;
    bubbles: {
        graphic: any;
        age: number;
        delay: number;
        x: number;
        y: number;
        size: number;
        phase: number;
        active: boolean;
    }[];
    frame: number;
    age: number;
    pendingTerrain: any;
    surface: number | null | undefined;
    constructor(a?: {});
    static BubbleContext(): any;
    conformToTerrain /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    updateSurface /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setSpread /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    spawnBubble(a: any): void;
    updateBubble /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    animate(a: any): void;
    init(): void;
    destroy(a: any): void;

    static bubbleContext: any;}
declare namespace SludgePuddleSprite {
    var SPLAT_WIDTH: number;
    var BASE_Y: number;
    var SWELL_TICKS: number;
    var SETTLE_TICKS: number;
    var BUBBLE_FORM_TICKS: number;
    var BUBBLE_LIFE_TICKS: number;
}
declare class SubmachineGunBulletSprite extends PIXI.Sprite {
    frame: number;
    revealFrame: number;
    constructor();
    animate(a: any): void;
}
declare class UziBulletSprite extends PIXI.Sprite {
    frame: number;
    revealFrame: number;
    constructor();
    animate(a: any): void;
}
declare class X75NadeSprite extends PIXI.Sprite {
    frame: number;
    constructor();
    animate(a: any): void;
    init(): void;
}
declare namespace X75NadeSprite {
    var TEXTURE: any;
}
declare class RectangleSprite extends PIXI.Sprite {
    constructor(a: any);
}
declare class ClusterNadeFragmentSprite extends PIXI.Sprite {
    nade: PIXI.Sprite;
    constructor();
}
declare class ClusterNadeSprite extends PIXI.Sprite {
    nade: PIXI.Sprite;
    constructor();
}
declare class NadeSprite extends PIXI.Sprite {
    nade: PIXI.Sprite;
    constructor();
}
declare class ShurikenBladeSprite extends PIXI.Sprite {
    glow: PIXI.Sprite;
    shuriken: PIXI.Sprite;
    constructor(a?: {});
    setTeamColor(a: any): void;
    animate(a: any): void;
}
declare class SnowballProjectileSprite extends PIXI.Sprite {
    trail: TrailSprite;
    snowball: PIXI.Sprite;
    frame: number;
    constructor();
    animate(a: any): void;
}
declare let rdScale: number;
declare const reducedLowerArmTextureScale = 0.9, HeadRaise = 16, PlayerHeadFits: {
    head_recruit5: {
        x: number;
        y: number;
    };
    head_redline: {
        scale: number;
        x: number;
        y: number;
    };
    head_current: {
        scale: number;
        x: number;
        y: number;
    };
    head_hardcase: {
        scale: number;
        x: number;
        y: number;
    };
    head_zulu_conan: {
        scale: number;
        y: number;
    };
    head_zulu_curly: {
        scale: number;
        y: number;
    };
    head_zulu_dreads: {
        y: number;
    };
    head_zulu_lazy: {
        scale: number;
        x: number;
    };
    head_zulu_long: {
        y: number;
    };
    head_zulu_messy: {
        y: number;
    };
    head_zulu_pony: {
        y: number;
    };
    head_zulu_pony2: {
        y: number;
    };
    head_zulu_short: {
        scale: number;
        y: number;
    };
    head_zulu_straight: {
        scale: number;
        y: number;
    };
    head_zulu_surfer: {
        scale: number;
        y: number;
    };
    head_zulu_tail: {
        scale: number;
        y: number;
    };
    head_zulu_wild: {
        scale: number;
        y: number;
    };
}, NearLegBootAnchorDrop = 0.05, DefaultLegAnchors: {
    legleftupper_ninja: number[];
    legleftlower_ninja: number[];
    legrightupper_ninja: number[];
    legrightlower_ninja: number[];
};
/** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */ declare function GetLegAnchor(a: any, b?: any, c?: any, d?: any): any;
/** @param {any} a @param {any} [b] */ declare function GetRagdollTexture(a: any, b?: any): any;
/** @param {any} a @param {any} [b] @param {any} [c] */ declare function GetRagdollTextureId(a: any, b?: any, c?: any): any;
/** @param {any} a @param {any} [b] @param {any} [c] */ declare function GetFlippedRagdollTextureId(a: any, b?: any, c?: any): any;
/** @param {any} a @param {any} [b] */ declare function GetHeadTextureId(a: any, b?: any): any;
declare function FitOGBodyPart(a: any): void;
declare class HeadSprite extends PIXI.Sprite {
    face: any;
    data: any;
    decal: any;
    z: number;
    constructor(a: any);
    animate(a: any): void;
    init(a: any): void;
}
declare class TorsoUpperSprite extends PIXI.Sprite {
    sprite: PIXI.Sprite;
    jetpack: PIXI.Sprite | undefined;
    decal: any;
    z: number;
    constructor(a: any);
}
declare class TorsoLowerSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ArmLeftUpperSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ArmLeftLowerSprite extends PIXI.Sprite {
    facingLeftTexture: any;
    facingRightTexture: any;
    facingLeftScale: number;
    facingRightScale: number;
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ArmRightUpperSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ArmRightLowerSprite extends PIXI.Sprite {
    facingLeftTexture: any;
    facingRightTexture: any;
    facingLeftScale: number;
    facingRightScale: number;
    decal: any;
    z: number;
    constructor(a: any);
}
declare class LegLeftUpperSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class LegLeftLowerSprite extends PIXI.Sprite {
    legBaseAnchorY: number;
    nearLegAnchorDrop: number;
    decal: any;
    z: number;
    constructor(a: any);
}
declare class LegRightUpperSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class LegRightLowerSprite extends PIXI.Sprite {
    legBaseAnchorY: number;
    nearLegAnchorDrop: number;
    decal: any;
    z: number;
    constructor(a: any);
}
declare let rdZombieScale: number;
declare function GetZombieTexture(a: any): any;
/** @param {any} a @param {any} [b] */ declare function GetZombieHeadTextureId(a: any, b?: any): any;
declare class ZombieHeadSprite extends PIXI.Sprite {
    face: any;
    data: any;
    decal: any;
    z: number;
    constructor(a: any);
    animate(a: any): void;
    init(a: any): void;
}
declare class ZombieTorsoUpperSprite extends PIXI.Sprite {
    sprite: PIXI.Sprite;
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ZombieTorsoLowerSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ZombieArmLeftUpperSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ZombieArmLeftLowerSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ZombieArmRightUpperSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ZombieArmRightLowerSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ZombieLegLeftUpperSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ZombieLegLeftLowerSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ZombieLegRightUpperSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare class ZombieLegRightLowerSprite extends PIXI.Sprite {
    decal: any;
    z: number;
    constructor(a: any);
}
declare var itemlist: {}, ItemList: {
    Fists: string;
    Shotgun: string;
    SubmachineGun: string;
    NadeLauncher: string;
    Barrett: string;
    ShockRifle: string;
    PulseGun: string;
    FlameThrower: string;
    RPG: string;
    Rifle: string;
    LaserGun: string;
    LinkGun: string;
    AK47: string;
    HandGrenade: string;
    ClusterGrenade: string;
    Shuriken: string;
    Snowball: string;
    Chainsaw: string;
    DesertEagle: string;
    Minigun: string;
    X75: string;
    MAC10: string;
    Bow: string;
    RocketLauncher: string;
    Carbine: string;
    BoomerangGun: string;
    M60: string;
    Uzi: string;
    Deagle: string;
    PaintballGun: string;
    LineGun: string;
    PaintBalloon: string;
    Flakstorm: string;
    Annihilator: string;
    Dragunov: string;
    Sludger: string;
    SawedOff: string;
    GrappleGun: string;
    Bouncyball: string;
    HealthBox: string;
    NadeBox: string;
    ClusterNadeBox: string;
    SnowballBox: string;
    ShurikenBox: string;
    Flag: string;
    ShotgunAmmo: string;
    RifleAmmo: string;
    AK47Ammo: string;
    BarrettAmmo: string;
    ChainsawAmmo: string;
    DesertEagleAmmo: string;
    FlameThrowerAmmo: string;
    LaserGunAmmo: string;
    LinkGunAmmo: string;
    MAC10Ammo: string;
    MinigunAmmo: string;
    NadeLauncherAmmo: string;
    PulseGunAmmo: string;
    RPGAmmo: string;
    ShockRifleAmmo: string;
    SMGAmmo: string;
    X75Ammo: string;
    AnnihilatorAmmo: string;
    Gold: string;
}, ItemMap: {
    Equip: {
        PRIMARY: number;
        SECONDARY: number;
        BELT: number;
        OTHER: number;
    };
};
/** @param {any} a @param {any} [b] */ declare function FindWeaponCustomization(a: any, b?: any): any;
declare var shurikenicon: {};
declare class ShurikenIcon extends PIXI.Sprite {
    constructor();
}
declare var clustergrenadeicon: {};
declare class ClusterGrenadeIcon extends PIXI.Sprite {
    constructor();
}
declare var handgrenadeicon: {};
declare class HandGrenadeIcon extends PIXI.Sprite {
    constructor();
}
declare var snowballicon: {};
declare class SnowballIcon extends PIXI.Sprite {
    constructor();
}
declare class SpriteFactory {
}
declare namespace SpriteFactory {
    var StaticIconArt: Map<any, any>;
    var CreateStaticIcon: (a: any) => any;
    var CreateSprite: (a: any) => any;
    var ApplyCustomTexture: (a: any, b?: any) => any;
}
declare let SpriteMap: {
    i0: typeof FistSprite;
};
declare var label: {};
declare class Label extends PIXI.Container {
    id: any;
    go: any;
    attached: any;
    edge: boolean;
    team: number;
    chatBubble: PIXI.Sprite | undefined;
    marker: PIXI.Sprite | null;
    tintColor: number;
    text: PIXI.Text;
    hw: number;
    hh: number;
    subText: PIXI.Text;
    skillTag: PIXI.Sprite;
    ratingTag: PIXI.Sprite;
    time: number;
    inClan: boolean;
    clanTag: PIXI.Text | undefined;
    markerTime: number | undefined;
    healthBar: PIXI.Sprite | undefined;
    chatTeam: any;
    constructor(a: any, b?: any, c?: any, d?: any);
    displayChatBubble(): void;
    hideChatBubble(): void;
    setText(a: any): void;
    setSubText(a: any, b?: boolean): void;
    showTitle(a?: boolean): void;
    hideTitle(): void;
    showSubTitle(): void;
    hideSubTitle(): void;
    stealthMode(a: any): void;
    updateHealth(): void;
    update(a: any, b: any, c: any, d: any, e?: boolean): void;
}
declare namespace Label {
    var HealthBarTextures: any[];
    var ZOMBIE_TINT: number;
}
declare var labelcontainer: {};
declare class LabelContainer extends PIXI.Container {
    labels: {};
    flagIndicators: {};
    flagIndicatorsEnabled: boolean;
    visibleTeam: number;
    viewport: {
        inverseScale: number;
        right: number;
        bottom: number;
    };
    constructor();
    update(a: any, b: any, c: any, d?: boolean): void;
    addFlagIndicator(a: any): void;
    removeFlagIndicator(a: any): void;
    updateFlagIndicators /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    clear(): void;
    onUpdateLabel(a: any): void;
    addLabel /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    onRemoveLabel(a: any): void;
    setVisibleTeam(a: any): void;
}
declare var parallax: {};
declare class Parallax extends PIXI.Container {
    maxParticles: number;
    minParticles: number;
    count: number;
    particles: any[];
    intensity: number;
    margin: number;
    _facedirection: boolean;
    rotate: boolean;
    _rotation: number;
    _drop: {
        min: number;
        max: number;
    };
    __scale: {
        min: number;
        max: number;
    };
    _alpha: {
        min: number;
        max: number;
    };
    _direction: {
        min: number;
        max: number;
    };
    _angular: {
        min: number;
        max: number;
    };
    _dirOffset: {
        min: number;
        max: number;
    };
    _dir: number;
    _tint: number;
    lastY: number;
    lastX: number;
    type: string;
    particleContainer: PIXI.ParticleContainer<PIXI.IParticle> | null | undefined;
    _offset: {
        min: number;
        max: number;
    } | undefined;
    constructor();
    clear(): void;
    initialize(a: any): void;
    resetWarpParticle(a: any, b?: number): void;
    positionWarpParticle(a: any): void;
    configureStarParticle /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateStarGlints(a: any): void;
    updateParticleBounds(): void;
    distribute(): void;
    update(a: any, b?: number): void;
}
declare var Customization: {
    HAIR: string;
    ENERGY: string;
    TORSO: string;
    FACE: string;
    BELT: string;
    ARMLEFTLOWER: string;
    ARMLEFTLOWER_FLIP: string;
    ARMLEFTUPPER: string;
    ARMRIGHTLOWER: string;
    ARMRIGHTLOWER_FLIP: string;
    ARMRIGHTUPPER: string;
    LEGLEFTLOWER: string;
    LEGLEFTUPPER: string;
    LEGRIGHTLOWER: string;
    LEGRIGHTUPPER: string;
};
declare const HeadCompatibility: {
    head: {
        allowHeadWrap: boolean;
    };
    head_private: {
        allowHeadWrap: boolean;
    };
    head_recruit4: {
        allowHeadWrap: boolean;
    };
    head_recruit5: {
        allowHeadWrap: boolean;
    };
    head_redberet: {
        allowHeadWrap: boolean;
    };
    head_ninja: {
        allowHeadWrap: boolean;
    };
    head_sandstorm: {
        allowHeadWrap: boolean;
    };
    head_whiteout: {
        allowHeadWrap: boolean;
    };
    head_cobalt: {
        allowHeadWrap: boolean;
    };
    head_hornet: {
        allowHeadWrap: boolean;
    };
    head_vanguard: {
        allowHeadWrap: boolean;
        allowFaceGear: boolean;
    };
    head_viridian: {
        allowHeadWrap: boolean;
        allowFaceGear: boolean;
    };
    head_striker: {
        allowHeadWrap: boolean;
        allowFaceGear: boolean;
    };
};
/** @param {any} a @param {any} [b] */ declare function CanDisplayFaceGear(a: any, b?: any): any;
/** @param {any} a @param {any} [b] */ declare function GetFaceTextureId(a: any, b?: any): string;
declare const BalaclavaHeadFit: {
    head: {
        scale: number;
        x: number;
        y: number;
    };
    head_private: {
        scale: number;
        x: number;
        y: number;
    };
    head_recruit: {
        scale: number;
        x: number;
        y: number;
    };
    head_recruit3: {
        scale: number;
        x: number;
        y: number;
    };
    head_recruit4: {
        scale: number;
        x: number;
        y: number;
    };
    head_recruit5: {
        scale: number;
        x: number;
        y: number;
    };
    head_recruit6: {
        scale: number;
        x: number;
        y: number;
    };
    head_redberet: {
        scale: number;
        x: number;
        y: number;
    };
    head_sandstorm: {
        scale: number;
        x: number;
        y: number;
    };
    head_whiteout: {
        scale: number;
        x: number;
        y: number;
    };
    head_cobalt: {
        scale: number;
        x: number;
        y: number;
    };
    head_hornet: {
        scale: number;
        x: number;
        y: number;
    };
    head_ultraviolet: {
        scale: number;
        x: number;
        y: number;
    };
    head_pitfighter: {
        scale: number;
        x: number;
        y: number;
    };
    head_riveter: {
        scale: number;
        x: number;
        y: number;
    };
    head_relay: {
        scale: number;
        x: number;
        y: number;
    };
    head_scrapjack: {
        scale: number;
        x: number;
        y: number;
    };
    head_deadbolt: {
        scale: number;
        x: number;
        y: number;
    };
    head_vex: {
        scale: number;
        x: number;
        y: number;
    };
    head_graveyard_shift: {
        scale: number;
        x: number;
        y: number;
    };
    head_marrow_rot: {
        scale: number;
        x: number;
        y: number;
    };
    head_hair_short: {
        scale: number;
        x: number;
        y: number;
    };
}, NinjaBalaclavaHeadFit: {
    head_ninja: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_afro: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_bachelor: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_conan: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_crest: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_curly: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_dreads: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_faux: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_frizzy: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_goku: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_lazy: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_long: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_messy: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_pony: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_pony2: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_punk: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_santa: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_short: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_slick: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_spikes: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_straight: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_surfer: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_tail: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_wild: {
        x: number;
        y: number;
        scale: number;
    };
}, NinjaTacticalHeadFit: {
    head_ninja: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_afro: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_bachelor: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_conan: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_crest: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_curly: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_dreads: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_faux: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_frizzy: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_goku: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_lazy: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_long: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_messy: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_pony: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_pony2: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_punk: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_santa: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_short: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_slick: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_spikes: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_straight: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_surfer: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_tail: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
    head_zulu_wild: {
        x: number;
        y: number;
        sx: number;
        sy: number;
    };
};
/** @param {any} a @param {any} [b] @param {any} [c] */ declare function FitBalaclava(a: any, b?: any, c?: any): void;
declare const OGShadesHeadFit: {
    head_ninja: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_afro: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_bachelor: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_conan: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_crest: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_curly: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_dreads: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_faux: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_frizzy: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_goku: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_lazy: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_long: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_messy: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_pony: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_pony2: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_punk: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_santa: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_short: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_slick: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_spikes: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_straight: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_surfer: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_tail: {
        x: number;
        y: number;
        scale: number;
    };
    head_zulu_wild: {
        x: number;
        y: number;
        scale: number;
    };
};
/** @param {any} a @param {any} [b] @param {any} [c] */ declare function FitShades(a: any, b?: any, c?: any): void;
declare const HeadwearHeadFit: {
    head_recruit: {
        scale: number;
        x: number;
        y: number;
    };
    head_recruit3: {
        scale: number;
        x: number;
        y: number;
    };
    head_recruit6: {
        scale: number;
        x: number;
        y: number;
    };
    head_ultraviolet: {
        scale: number;
        x: number;
        y: number;
    };
    head_pitfighter: {
        scale: number;
        x: number;
        y: number;
    };
    head_riveter: {
        scale: number;
        x: number;
        y: number;
    };
    head_relay: {
        scale: number;
        x: number;
        y: number;
    };
    head_scrapjack: {
        scale: number;
        x: number;
        y: number;
    };
    head_deadbolt: {
        scale: number;
        x: number;
        y: number;
    };
    head_vex: {
        scale: number;
        x: number;
        y: number;
    };
    head_graveyard_shift: {
        scale: number;
        x: number;
        y: number;
    };
    head_marrow_rot: {
        scale: number;
        x: number;
        y: number;
    };
    head_hair_short: {
        scale: number;
        x: number;
        y: number;
    };
    head_redline: {
        scale: number;
        x: number;
        y: number;
    };
    head_current: {
        scale: number;
        x: number;
        y: number;
    };
    head_hardcase: {
        scale: number;
        x: number;
        y: number;
    };
};
/** @param {any} a @param {any} [b] @param {any} [c] */ declare function FitHeadwear(a: any, b?: any, c?: any): void;
declare const GameCommands: {
    CLEAR: string;
    MESSAGE: string;
    SHUTDOWN: string;
    LOAD: string;
    SPAWN: string;
    PAUSE: string;
    SPECTATE: string;
    JOIN: string;
    SPIDER: string;
    PREFERENCE: string;
    KILL: string;
    SUICIDE: string;
    EXPLODE: string;
    LOGIN: string;
    CLIENTS: string;
    COMMANDS: string;
    KICK: string;
    MUTE_ACCOUNT: string;
    UNMUTE_ACCOUNT: string;
    BAN_ACCOUNT: string;
    UNBAN_ACCOUNT: string;
    BAN: string;
    BALANCE: string;
    PARAMS: string;
    MEMSTATS: string;
    WAVE: string;
    SALUTE: string;
    MAGIC: string;
    TOSS: string;
    FIREWORKS: string;
    BUSY: string;
    DONE: string;
    LOG_PERF: string;
    SPAWN_BOT: string;
    DISABLE_BOTS: string;
    IMMORTAL: string;
    INVASION: string;
    HOSTILE: string;
    WAYPOINTS: string;
    DEBUG: string;
    DEBUG_CLIENT: string;
    DEBUG_DRAW: string;
    READY: string;
    RECORD: string;
};
/** @param {any} a @param {any} [b] */ declare function GameStatus(a: any, b?: any): void;
declare namespace GameStatus {
    var _q: {
        JOIN: number;
        LEAVE: number;
        SPEC: number;
        LIST: number;
    };
    export { _q as Player };
    export var _s: {
        RUNNING: number;
        PAUSED: number;
        GAMEOVER: number;
        COUNTDOWN: number;
        LEADER: number;
        TEAM: number;
        DAMAGE: number;
    };
    export { _s as Game };
    export var Settings: {
        WORLD: number;
    };
}
declare var killfeed: {};
declare class KillFeed extends PIXI.Container {
    feedWidth: any;
    rows: any[];
    free: any[];
    nextChange: number;
    moving: boolean;
    lastUpdate: number;
    constructor(a: any);
    preloadLabel(a: any): void;
    releaseLabel(a: any): void;
    push(a: any, b?: number): void;
    createRow(): PIXI.Container<PIXI.ContainerChild>;
    fillRow /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    layoutRow(a: any): void;
    schedule(): void;
    update(a: any): void;
    clear(): void;
    static setLabel(a: any, b: any, c?: number): void;
    static shorten(a: any): any;
}
declare namespace KillFeed {
    var TEXT_KEY: string;
    var MAX_ROWS: number;
    var MAX_CHARS: number;
    var PRELOADED_COUNT: number;
    var ROW_HEIGHT: number;
    var ROW_PITCH: number;
    var PADDING: number;
    var GAP: number;
    var ICON_WIDTH: number;
    var ICON_HEIGHT: number;
    var BACKGROUND_ALPHA: number;
    var OWN_BACKGROUND_ALPHA: number;
    var LIFETIME_MS: number;
    var FADE_MS: number;
}
declare var teamscore: {};
declare class TeamScore extends PIXI.Container {
    flashing: boolean | null;
    sides: {
        flash: PIXI.Sprite;
        bar: PIXI.Sprite;
        icon: any;
        points: number;
        value: number;
    }[];
    tintIcons: boolean;
    constructor(a: any);
    applyTeamColors(): void;
    setPoints(a: any, b: any, c?: number): void;
    update(a: any): void;
}
declare namespace TeamScore {
    var WIDTH: number;
    var HEIGHT: number;
    var ICON_SIZE: number;
    var FLASH_MS: number;
}
declare var actiontable: {};
declare class ActionTable extends PIXI.Container {
    tableWidth: number;
    tableHeight: number;
    listItemCount: number;
    teamScore: TeamScore | null;
    feed: KillFeed;
    place: any;
    pLocal: PIXI.Text | undefined;
    ownRank: any;
    constructor();
    register(a: any, b?: number): void;
    registerKill(a: any): void;
    update(a: any): void;
    setMode(a: any): void;
    displayTeamScore(a: any): void;
    arrange(a: any): void;
    showStandings(): void;
    applyTeamColors(): void;
    updateTeamScore(a: any): void;
    display1V1UI(): void;
    displayDMUI(): void;
    updateTopListing(a: any): void;
    getWidth(): number;
    getHeight(): number;
}
declare namespace ActionTable {
    var STANDINGS_WIDTH: number;
}
declare class AmmoBar extends PIXI.Container {
    barWidth: number;
    barHeight: number;
    beltX: number;
    beltWidth: number;
    totalWidth: number;
    value: number;
    maxValue: number;
    beltAmmoAmount: number;
    beltIcon: any;
    compactLayout: boolean;
    background: PIXI.Graphics;
    itemTitle: any;
    ammoIcon: PIXI.Sprite;
    bar: PIXI.Container<PIXI.ContainerChild>;
    numElements: number;
    elements: PIXI.Sprite[];
    ammoCount: any;
    reloadLabelWidth: any;
    preloadedBeltCount: number;
    preloadedCount: number;
    shotCooldownBar: PIXI.Container<PIXI.ContainerChild>;
    shotCooldownFill: PIXI.Graphics;
    beltItemTitle: any;
    beltAmmoCount: any;
    constructor();
    setValue(a: any): void;
    showUnlimited(): void;
    positionAmmoCount(): void;
    getValue(): number;
    setShotCooldown(a: any, b: any, c: any, d?: number): void;
    setReloadProgress(a: any, b: any, c?: number): void;
    setMaxValue /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    preloadCounts(a: any): void;
    subtract(): void;
    update(): void;
    setItem(a: any): void;
    setBeltItem(a: any): void;
    setCompactLayout(a: any): void;
    layoutAmmoVisuals(): void;
    layoutBeltIcon(): void;
    decrementBeltValue(): void;
    updateLabel /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateAmmoValue(a: any): void;
    updateBeltValue(a: any): void;
    getWidth(): number;
    getHeight(): number;
}
declare namespace AmmoBar {
    var MAX_VALUE: number;
    var MAX_PRELOADED_COUNT: number;
    var BELT_ICON_VERTICAL_OFFSET: number;
    var AMMO_ICON_X: number;
    var AMMO_ICON_Y: number;
    var AMMO_ELEMENT_X: number;
    var AMMO_ELEMENT_Y: number;
    var AMMO_ELEMENT_GAP: number;
    var COMPACT_HEIGHT: number;
    var COMPACT_BELT_X: number;
    var LabelTextCacheKey: string;
    var AmmoTextCacheKey: string;
    var BeltTextCacheKey: string;
}
declare var damagevignette: {};
declare class DamageVignette extends PIXI.Sprite {
    eventMode: string;
    targetAlpha: number;
    fadeBound: () => void;
    textureWidth: any;
    textureHeight: number | undefined;
    constructor(a: any, b: any, c?: number);
    resize(a: any, b: any, c?: number): void;
    setIntensity(a: any, b?: boolean): void;
    fade(a?: number): void;
    destroy(a: any): void;
}
declare var escapemenu: {};
declare class EscapeMenu extends PIXI.Graphics {
    mute: string;
    interactive: boolean;
    menuWidth: number;
    sectionLabel: PIXI.Text;
    title: PIXI.Text;
    closeButton: ImgButton;
    muteButton: EscapeMenuButton;
    controlsButton: EscapeMenuButton;
    weaponMenuButton: EscapeMenuButton;
    roleButton: EscapeMenuButton;
    showPingAndFps: Checkbox;
    leaveLabel: PIXI.Text;
    escapeButton: EscapeMenuButton;
    dividerY: any;
    menuHeight: number | undefined;
    touch: any;
    constructor();
    layout(): void;
    drawPanel(): void;
    createCloseButton(): ImgButton;
    setRoleAction(a: any, b: any, c: any, d?: boolean): void;
    setTouch(a: any): void;
    getSoundStatus(): "AUDIO ENABLED" | "AUDIO MUTED";
    onMute(): void;
    setMuted(a: any): void;
}
declare namespace EscapeMenu {
    var PAD: number;
    var CLOSE: string;
    var MUTE: string;
    var CONTROLS: string;
    var TOUCH_LAYOUT: string;
    var SETTINGS: string;
    var WEAPONS: string;
    var EXIT: string;
    var CHANGE_ROLE: string;
    var MUTE_NO: string;
    var MUTE_YES: string;
}
declare class EscapeMenuButton extends PIXI.Graphics {
    buttonWidth: number;
    buttonHeight: number;
    iconSize: number;
    danger: boolean;
    compact: boolean;
    pressed: boolean;
    hover: boolean;
    interactive: boolean;
    enabled: boolean;
    cursor: string;
    hitArea: PIXI.Rectangle;
    title: PIXI.Text;
    subtitle: PIXI.Text;
    shortcut: PIXI.Text;
    icon: PIXI.Sprite | undefined;
    eventMode: PIXI.EventMode | undefined;
    constructor(a: any, b: any, c: any, d?: any, e?: boolean, f?: boolean);
    drawBackground(): void;
    scaleIcon(): void;
    setEnabled(a: any): void;
    setSubtitle(a: any): void;
    onMouseOver(): void;
    onMouseOut(): void;
    onMouseDown(): void;
    onMouseUp(): void;
    setIcon(a: any): void;
}
declare namespace EscapeMenuButton {
    var TEXT_X: number;
    var SHORTCUT_WIDTH: number;
}
declare var flagalert: {};
declare class FlagAlertRow extends PIXI.Container {
    frame: PIXI.Graphics;
    glow: PIXI.Sprite;
    icon: PIXI.Sprite;
    title: PIXI.Text;
    carrier: PIXI.Text;
    shownAt: any;
    shownTitle: any;
    shownName: any;
    flagTeam: any;
    accent: any;
    threat: any;
    rowHeight: any;
    constructor();
    show /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
    hide(): void;
    animate(a: any): void;
}
declare class FlagAlert extends PIXI.Container {
    eventMode: string;
    interactiveChildren: boolean;
    threatRow: FlagAlertRow;
    ownRow: FlagAlertRow;
    banner: PIXI.Container<PIXI.ContainerChild>;
    line: PIXI.Graphics;
    caption: PIXI.Text;
    headline: PIXI.Text;
    points: PIXI.Text[];
    baseScale: any;
    maxWidth: any;
    ownFlagTaken: boolean | undefined;
    enemyFlagTaken: boolean | undefined;
    bannerWidth: any;
    bannerStart: number | undefined;
    constructor();
    static warmFonts(): void;
    setLayout /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    setHolders(a: any, b: any, c?: number): void;
    setRow /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] @param {any} [g] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any): void;
    showScore(a: any, b: any, c: any, d: any, e?: number): void;
    contentHeight(): any;
    clear(): void;
    update(a: any): void;
}
declare namespace FlagAlert {
    var RESOLUTION: number;
    var THREAT_COLOR: number;
    var OWN_COLOR: number;
    var THREAT_HEIGHT: number;
    var ROW_HEIGHT: number;
    var GAP: number;
    var BANNER_TOP: number;
    var BANNER_HEIGHT: number;
    var MAX_NAME_WIDTH: number;
    var ENTRY_MS: number;
    var FLASH_MS: number;
    var PULSE_MS: number;
    var SCORE_MS: number;
    var FADE_MS: number;
}
declare class GameoverDisplay extends PIXI.Container {
    _width: number;
    _height: number;
    duelOutcome: boolean;
    victory: boolean;
    prominent: boolean;
    panelOffsetY: number;
    panel: PIXI.Graphics;
    gameoverTitle: PIXI.Text;
    gameoverDetail: PIXI.Text;
    countdownClock: PIXI.Text;
    count: any;
    panelWidth: number | undefined;
    panelHeight: number | undefined;
    panelX: number | undefined;
    constructor();
    setContent(a: any): void;
    updateCountdown(a: any): void;
    drawPanel(): void;
    getWidth(): number;
    getHeight(): number;
    showClock(): void;
    hideClock(): void;
}
declare namespace GameoverDisplay {
    var CountdownTextCache: {};
    var GetCachedCountdownText: (a: any) => any;
}
declare var goldcount: {};
declare class GoldCount extends PIXI.Container {
    cardWidth: number;
    cardHeight: number;
    compactLayout: boolean;
    background: PIXI.Graphics;
    label: any;
    goldIcon: PIXI.Sprite;
    goldText: any;
    gold: number;
    constructor();
    setCompactLayout(a: any): void;
    increment(a: any): void;
    setValue(a: any): void;
    getWidth(): number;
    getHeight(): number;
}
declare namespace GoldCount {
    var LabelTextCacheKey: string;
    var ValueTextCacheKey: string;
    var ICON_X: number;
    var ICON_Y: number;
    var COMPACT_MAX_VALUE_WIDTH: number;
}
declare class HealthBar extends PIXI.Container {
    barWidth: number;
    barHeight: number;
    value: number;
    maxValue: number;
    compactLayout: boolean;
    background: PIXI.Graphics;
    healthIcon: PIXI.Sprite;
    bar: PIXI.Container<PIXI.ContainerChild>;
    numElements: number;
    elements: PIXI.Sprite[];
    valueText: any;
    burnIcon: PIXI.Sprite;
    burning: boolean;
    constructor();
    setValue(a: any): void;
    getValue(): number;
    setBurning(a: any): void;
    setCompactLayout(a: any): void;
    update(): void;
    getWidth(): number;
    getHeight(): number;
}
declare namespace HealthBar {
    var MAX_VALUE: number;
    var TextCacheKey: string;
}
declare var leaderboard: {};
declare class Leaderboard extends PIXI.Container {
    lastRefreshAt: number;
    dirtyRows: Set<any>;
    background: PIXI.Graphics;
    spectatorRows: any;
    spectatorContainer: PIXI.Sprite;
    spectatorTitle: PIXI.Text;
    invalidated: boolean | undefined;
    alphaPointsTotal: any;
    bravoPointsTotal: any;
    presentedAlphaPoints: any;
    presentedBravoPoints: any;
    constructor();
    init(): void;
    shouldRefresh(a?: number): boolean;
    attachRow(a: any): void;
    detachRow(a: any): void;
    updateTeamPoints(a: any): void;
    flushPresentation(): void;
    addSpectator(a: any): boolean;
    removeSpectator(a: any): boolean;
    updateSpectators(): void;
}
declare namespace Leaderboard {
    var TextCacheKey: string;
    var RecordFields: string[];
    var HasClientChanges: (a: any, b?: any) => boolean;
    var ApplyRecord: (a: any, b?: any) => void;
    var UpdateRowText: (a: any, b?: any, c?: any) => void;
    var DrawPanel: (a: any, b?: any, c?: any) => void;
    var DrawHeader: (a: any, b: any, c?: string) => {
        titleField: string;
        hintField: PIXI.Text;
    };
    var DrawTableHeader: (a: any, b?: any, c?: any, d?: any) => PIXI.Graphics;
    var DrawTeamCard: (a: any, b?: any, c?: any, d?: any, e?: any, f?: any) => PIXI.Graphics;
    var DrawInfoCard: (a: any, b?: any, c?: any) => void;
    var StyleInfoCard: (a: any) => void;
    var PositionInfoCardIcons: (a: any) => void;
    var StyleTitle: (a: any, b?: any) => void;
    var StyleColumns: (...a: any[]) => void;
    var StyleTeamTitle: (a: any, b?: any) => void;
    var ConfigureRow: (a: any, b?: any, c?: any, d?: any, e?: any, f?: any) => void;
    var AddDeathIndicator: (a: any, b?: any) => void;
    var AddMuteIndicator: (a: any) => void;
    var RefreshMuteIndicator: (a: any) => void;
    var FitName: (a: any) => void;
    var NAME_MIN_SCALE: number;
    var SetRowAlive: (a: any, b?: any) => void;
    var RefreshRowBackground: (a: any, b?: any) => void;
}
declare class LeaderboardRow extends PIXI.Sprite {
    sid: any;
    muteIdentity: any;
    name: any;
    local: any;
    title: any;
    clanId: any;
    clanName: any;
    skill: any;
    interactive: boolean;
    level: any;
    nameField: PIXI.Text;
    ratingTag: PIXI.Sprite;
    skillIndex: number;
    skillTag: PIXI.Sprite;
    constructor(a: any);
    setName(a: any): void;
    setSkill(a: any): void;
    updateCached /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateRatio(): void;
    getskill(): any;
    mark(): void;
    unmark(): void;
}
declare class RowLabel extends PIXI.Container {
    background: PIXI.Graphics;
    eventMode: string;
    interactiveChildren: boolean;
    nameFieldTitle: PIXI.Text;
    levelFieldTitle: PIXI.Text;
    skillFieldTitle: PIXI.Text;
    clanFieldTitle: PIXI.Text;
    descTitle: PIXI.Text;
    nameField: PIXI.Text;
    levelField: PIXI.Text;
    skillField: PIXI.Text;
    clanField: PIXI.Text;
    ratingTag: PIXI.Sprite | null;
    skillTag: PIXI.Sprite | null;
    constructor();
    update /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
}
declare var playerdropdown: {};
declare class PlayerDropdown extends PIXI.Container {
    target: any;
    interactive: boolean;
    hitArea: PIXI.Rectangle;
    background: PIXI.Graphics;
    muteRow: PlayerDropdownActionRow;
    unmuteRow: PlayerDropdownActionRow;
    inviteRow: PlayerDropdownActionRow;
    constructor();
    onInvite(): Promise<void>;
    onMute(): void;
    onUnmute(): void;
    show(): void;
}
declare namespace PlayerDropdown {
    var Action: {
        MUTE: string;
        UNMUTE: string;
        INVITE: string;
    };
}
declare class PlayerDropdownActionRow extends PIXI.Container {
    actionText: PIXI.Text;
    interactive: boolean;
    hitArea: PIXI.Rectangle;
    constructor(a: any, b?: any, c?: any);
}
declare var dm_leaderboard: {};
declare class LeaderboardDM extends Leaderboard {
    _width: number;
    _height: number;
    invalidated: boolean;
    dropdown: PlayerDropdown;
    header: {
        titleField: string;
        hintField: PIXI.Text;
    };
    killslevelField: PIXI.Text;
    damageTitleField: PIXI.Text;
    deathslevelField: PIXI.Text;
    ratiolevelField: PIXI.Text;
    skilllevelField: PIXI.Text;
    table: PIXI.Container<PIXI.ContainerChild>;
    tableHeader: PIXI.Graphics;
    rows: any;
    rowLabel: DMRowLabel;
    constructor();
    validate(): void;
    reset(): void;
    hide(): void;
    updateTeamPoints(): void;
    addClient(a: any): void;
    displayDropdown(a: any): void;
    hideDropdown(): void;
    removeClient(a: any): void;
    displayClientInfo(a: any): void;
    hideClientInfo(): void;
    moveClientInfo(a: any): void;
    updateClient(a: any): void;
    update(): void;
    getWidth(): number;
    getHeight(): number;
}
declare class DMLeaderboardRow extends PIXI.Sprite {
    sid: any;
    muteIdentity: any;
    name: any;
    local: any;
    title: any;
    clanId: any;
    clanName: any;
    skill: any;
    team: any;
    alive: any;
    damage: number;
    ratio: number;
    interactive: boolean;
    kills: any;
    deaths: any;
    level: any;
    leaderboardRow: PIXI.Sprite;
    nameField: PIXI.Text;
    killsField: any;
    damageField: any;
    deathsField: any;
    ratioField: any;
    skillField: any;
    ratingTag: PIXI.Sprite;
    skillIndex: number;
    skillTag: PIXI.Sprite;
    constructor(a: any);
    setName(a: any): void;
    setKills(a: any): void;
    setDamage(a: any): void;
    setDeaths(a: any): void;
    setSkill(a: any): void;
    updateRatio(): void;
    updateCached /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getKills(): any;
    getDeaths(): any;
    getDamage(): number;
    getRatio(): number;
    getskill(): any;
    mark(): void;
    unmark(): void;
}
declare class DMRowLabel extends PIXI.Container {
    background: PIXI.Graphics;
    eventMode: string;
    interactiveChildren: boolean;
    nameFieldTitle: PIXI.Text;
    levelFieldTitle: PIXI.Text;
    skillFieldTitle: PIXI.Text;
    clanFieldTitle: PIXI.Text;
    descTitle: PIXI.Text;
    nameField: PIXI.Text;
    levelField: PIXI.Text;
    skillField: PIXI.Text;
    clanField: PIXI.Text;
    ratingTag: PIXI.Sprite | null;
    skillTag: PIXI.Sprite | null;
    constructor();
    update /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
}
declare var tdm_leaderboard: {};
declare class LeaderboardTDM extends Leaderboard {
    _width: number;
    _height: number;
    invalidated: boolean;
    dropdown: PlayerDropdown;
    alphaCard: PIXI.Graphics;
    bravoCard: PIXI.Graphics;
    alphaTitleField: PIXI.Text;
    bravoTitleField: PIXI.Text;
    alphaKillsTitleField: PIXI.Text;
    alphaDamageTitleField: PIXI.Text;
    alphaDeathsTitleField: PIXI.Text;
    alphaRatioTitleField: PIXI.Text;
    alphaSkillTitleField: PIXI.Text;
    bravoKillsTitleField: PIXI.Text;
    bravoDamageTitleField: PIXI.Text;
    bravoDeathsTitleField: PIXI.Text;
    bravoRatioTitleField: PIXI.Text;
    bravoSkillTitleField: PIXI.Text;
    alphaFlag: PIXI.Sprite;
    bravoFlag: PIXI.Sprite;
    alphaPoints: PIXI.Text;
    bravoPoints: PIXI.Text;
    bravoPointsTotal: number;
    alphaPointsTotal: number;
    alphaHeader: PIXI.Graphics;
    bravoHeader: PIXI.Graphics;
    table: PIXI.Container<PIXI.ContainerChild>;
    rowsAlpha: any;
    rowsBravo: any;
    rowLabel: TDMRowLabel;
    constructor(a?: boolean);
    validate(): void;
    reset(): void;
    getTeamRows(a: any): any;
    hide(): void;
    addClient(a: any): void;
    displayDropdown(a: any): void;
    hideDropdown(): void;
    removeClient(a: any): void;
    displayClientInfo(a: any): void;
    hideClientInfo(): void;
    moveClientInfo(a: any): void;
    updateClient /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(): void;
    getWidth(): number;
    getHeight(): number;
}
declare namespace LeaderboardTDM {
    var TEAM_ALPHA: number;
    var TEAM_BRAVO: number;
}
declare class LeaderboardTDMRow extends PIXI.Sprite {
    sid: any;
    muteIdentity: any;
    name: any;
    local: any;
    title: any;
    clanId: any;
    clanName: any;
    skill: any;
    team: any;
    alive: any;
    damage: number;
    ratio: number;
    interactive: boolean;
    kills: any;
    deaths: any;
    level: any;
    leaderboardRow: PIXI.Sprite;
    nameField: PIXI.Text;
    killsField: any;
    damageField: any;
    deathsField: any;
    ratioField: any;
    skillField: any;
    ratingTag: PIXI.Sprite;
    skillIndex: number;
    skillTag: PIXI.Sprite;
    constructor(a: any);
    setName(a: any): void;
    setKills(a: any): void;
    setDeaths(a: any): void;
    setDamage(a: any): void;
    setSkill(a: any): void;
    updateRatio(): void;
    updateCached /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getKills(): any;
    getDeaths(): any;
    getDamage(): number;
    getRatio(): number;
    getSkill(): any;
    mark(): void;
    unmark(): void;
}
declare class TDMRowLabel extends PIXI.Container {
    background: PIXI.Graphics;
    eventMode: string;
    interactiveChildren: boolean;
    nameFieldTitle: PIXI.Text;
    titleFieldTitle: PIXI.Text;
    skillFieldTitle: PIXI.Text;
    clanFieldTitle: PIXI.Text;
    descTitle: PIXI.Text;
    nameField: PIXI.Text;
    titleField: PIXI.Text;
    skillField: PIXI.Text;
    clanField: PIXI.Text;
    ratingTag: PIXI.Sprite | null;
    skillTag: PIXI.Sprite | null;
    constructor();
    update /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
}
declare var ctf_leaderboard: {};
declare class LeaderboardCTF extends Leaderboard {
    _width: number;
    _height: number;
    invalidated: boolean;
    dropdown: PlayerDropdown;
    alphaCard: PIXI.Graphics;
    bravoCard: PIXI.Graphics;
    alphaTitleField: PIXI.Text;
    bravoTitleField: PIXI.Text;
    alphaKillsTitleField: PIXI.Text;
    alphaDamageTitleField: PIXI.Text;
    alphaDeathsTitleField: PIXI.Text;
    alphaRatioTitleField: PIXI.Text;
    alphaPointsTitleField: PIXI.Text;
    alphaSkillTitleField: PIXI.Text;
    bravoKillsTitleField: PIXI.Text;
    bravoDamageTitleField: PIXI.Text;
    bravoDeathsTitleField: PIXI.Text;
    bravoRatioTitleField: PIXI.Text;
    bravoPointsTitleField: PIXI.Text;
    bravoSkillTitleField: PIXI.Text;
    alphaFlag: PIXI.Sprite;
    bravoFlag: PIXI.Sprite;
    alphaPoints: PIXI.Text;
    bravoPoints: PIXI.Text;
    bravoPointsTotal: number;
    alphaPointsTotal: number;
    alphaHeader: PIXI.Graphics;
    bravoHeader: PIXI.Graphics;
    table: PIXI.Container<PIXI.ContainerChild>;
    rowsAlpha: any;
    rowsBravo: any;
    rowLabel: CTFRowLabel;
    constructor();
    validate(): void;
    reset(): void;
    hide(): void;
    getTeamRows(a: any): any;
    addClient(a: any): void;
    displayDropdown(a: any): void;
    hideDropdown(): void;
    removeClient(a: any): void;
    displayClientInfo(a: any): void;
    hideClientInfo(): void;
    moveClientInfo(a: any): void;
    updateClient /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(): void;
    getWidth(): number;
    getHeight(): number;
}
declare namespace LeaderboardCTF {
    var TEAM_ALPHA: number;
    var TEAM_BRAVO: number;
}
declare class CTFLeaderboardRow extends PIXI.Sprite {
    sid: any;
    muteIdentity: any;
    name: any;
    local: any;
    title: any;
    clanId: any;
    clanName: any;
    skill: any;
    team: any;
    alive: any;
    damage: number;
    ratio: number;
    interactive: boolean;
    kills: any;
    deaths: any;
    points: any;
    level: any;
    leaderboardRow: PIXI.Sprite;
    nameField: PIXI.Text;
    killsField: any;
    damageField: any;
    deathsField: any;
    ratioField: any;
    skillField: any;
    pointsField: any;
    ratingTag: PIXI.Sprite;
    skillIndex: number;
    skillTag: PIXI.Sprite;
    constructor(a: any);
    setName(a: any): void;
    setKills(a: any): void;
    setDeaths(a: any): void;
    setPoints(a: any): void;
    setDamage(a: any): void;
    setSkill(a: any): void;
    updateRatio(): void;
    updateCached /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getKills(): any;
    getDeaths(): any;
    getPoints(): any;
    getDamage(): number;
    getRatio(): number;
    getSkill(): any;
    mark(): void;
    unmark(): void;
}
declare class CTFRowLabel extends PIXI.Container {
    background: PIXI.Graphics;
    eventMode: string;
    interactiveChildren: boolean;
    nameFieldTitle: PIXI.Text;
    titleFieldTitle: PIXI.Text;
    skillFieldTitle: PIXI.Text;
    clanFieldTitle: PIXI.Text;
    descTitle: PIXI.Text;
    nameField: PIXI.Text;
    titleField: PIXI.Text;
    skillField: PIXI.Text;
    clanField: PIXI.Text;
    ratingTag: PIXI.Sprite | null;
    skillTag: PIXI.Sprite | null;
    constructor();
    update /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
}
declare var db_leaderboard: {};
declare class LeaderboardDB extends Leaderboard {
    _width: number;
    _height: number;
    invalidated: boolean;
    dropdown: PlayerDropdown;
    alphaCard: PIXI.Graphics;
    bravoCard: PIXI.Graphics;
    alphaTitleField: PIXI.Text;
    bravoTitleField: PIXI.Text;
    alphaKillsTitleField: PIXI.Text;
    alphaDamageTitleField: PIXI.Text;
    alphaDeathsTitleField: PIXI.Text;
    alphaRatioTitleField: PIXI.Text;
    alphaSkillTitleField: PIXI.Text;
    bravoKillsTitleField: PIXI.Text;
    bravoDamageTitleField: PIXI.Text;
    bravoDeathsTitleField: PIXI.Text;
    bravoRatioTitleField: PIXI.Text;
    bravoSkillTitleField: PIXI.Text;
    alphaFlag: PIXI.Sprite;
    bravoFlag: PIXI.Sprite;
    alphaPoints: PIXI.Text;
    bravoPoints: PIXI.Text;
    bravoPointsTotal: number;
    alphaPointsTotal: number;
    alphaHeader: PIXI.Graphics;
    bravoHeader: PIXI.Graphics;
    table: PIXI.Container<PIXI.ContainerChild>;
    rowsAlpha: any;
    rowsBravo: any;
    rowLabel: DBRowLabel;
    constructor();
    validate(): void;
    reset(): void;
    getTeamRows(a: any): any;
    hide(): void;
    addClient(a: any): void;
    displayDropdown(a: any): void;
    hideDropdown(): void;
    removeClient(a: any): void;
    displayClientInfo(a: any): void;
    hideClientInfo(): void;
    moveClientInfo(a: any): void;
    registerTeamPoint(a: any): void;
    updateClient /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(): void;
    getWidth(): number;
    getHeight(): number;
}
declare namespace LeaderboardDB {
    var TEAM_ALPHA: number;
    var TEAM_BRAVO: number;
}
declare class LeaderboardDBRow extends PIXI.Sprite {
    sid: any;
    muteIdentity: any;
    name: any;
    local: any;
    title: any;
    clanId: any;
    clanName: any;
    skill: any;
    team: any;
    alive: any;
    damage: number;
    ratio: number;
    interactive: boolean;
    kills: any;
    deaths: any;
    level: any;
    leaderboardRow: PIXI.Sprite;
    nameField: PIXI.Text;
    killsField: any;
    damageField: any;
    deathsField: any;
    ratioField: any;
    skillField: any;
    ratingTag: PIXI.Sprite;
    skillIndex: number;
    skillTag: PIXI.Sprite;
    constructor(a: any);
    setName(a: any): void;
    setKills(a: any): void;
    setDeaths(a: any): void;
    setDamage(a: any): void;
    setSkill(a: any): void;
    updateRatio(): void;
    updateCached /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getKills(): any;
    getDeaths(): any;
    getDamage(): number;
    getRatio(): number;
    getSkill(): any;
    mark(): void;
    unmark(): void;
}
declare class DBRowLabel extends PIXI.Container {
    background: PIXI.Graphics;
    eventMode: string;
    interactiveChildren: boolean;
    nameFieldTitle: PIXI.Text;
    titleFieldTitle: PIXI.Text;
    skillFieldTitle: PIXI.Text;
    clanFieldTitle: PIXI.Text;
    descTitle: PIXI.Text;
    nameField: PIXI.Text;
    titleField: PIXI.Text;
    skillField: PIXI.Text;
    clanField: PIXI.Text;
    ratingTag: PIXI.Sprite | null;
    skillTag: PIXI.Sprite | null;
    constructor();
    update /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
}
declare var tr_leaderboard: {};
declare class LeaderboardTR extends Leaderboard {
    _width: number;
    _height: number;
    invalidated: boolean;
    dropdown: PlayerDropdown;
    header: {
        titleField: string;
        hintField: PIXI.Text;
    };
    killsTitleField: PIXI.Text;
    damageTitleField: PIXI.Text;
    deathsTitleField: PIXI.Text;
    ratioTitleField: PIXI.Text;
    skillTitleField: PIXI.Text;
    table: PIXI.Container<PIXI.ContainerChild>;
    tableHeader: PIXI.Graphics;
    rows: any;
    rowLabel: TRRowLabel;
    constructor();
    validate(): void;
    reset(): void;
    hide(): void;
    updateTeamPoints(): void;
    addClient(a: any): void;
    displayDropdown(a: any): void;
    hideDropdown(): void;
    removeClient(a: any): void;
    displayClientInfo(a: any): void;
    hideClientInfo(): void;
    moveClientInfo(a: any): void;
    updateClient(a: any): void;
    update(): void;
    getWidth(): number;
    getHeight(): number;
}
declare class TRLeaderboardRow extends PIXI.Sprite {
    sid: any;
    muteIdentity: any;
    name: any;
    local: any;
    title: any;
    clanId: any;
    clanName: any;
    skill: any;
    team: any;
    alive: any;
    damage: number;
    ratio: number;
    interactive: boolean;
    kills: any;
    deaths: any;
    level: any;
    leaderboardRow: PIXI.Sprite;
    nameField: PIXI.Text;
    killsField: any;
    damageField: any;
    deathsField: any;
    ratioField: any;
    skillField: any;
    ratingTag: PIXI.Sprite;
    skillIndex: number;
    skillTag: PIXI.Sprite;
    constructor(a: any);
    setKills(a: any): void;
    setDamage(a: any): void;
    setDeaths(a: any): void;
    setSkill(a: any): void;
    updateRatio(): void;
    updateCached /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getKills(): any;
    getDeaths(): any;
    getDamage(): number;
    getRatio(): number;
    getskill(): any;
    mark(): void;
    unmark(): void;
}
declare class TRRowLabel extends PIXI.Container {
    background: PIXI.Graphics;
    eventMode: string;
    interactiveChildren: boolean;
    nameFieldTitle: PIXI.Text;
    titleFieldTitle: PIXI.Text;
    skillFieldTitle: PIXI.Text;
    clanFieldTitle: PIXI.Text;
    descTitle: PIXI.Text;
    nameField: PIXI.Text;
    titleField: PIXI.Text;
    skillField: PIXI.Text;
    clanField: PIXI.Text;
    ratingTag: PIXI.Sprite | null;
    skillTag: PIXI.Sprite | null;
    constructor();
    update /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
}
declare var onevone_leaderboard: {};
declare class Leaderboard1V1 extends Leaderboard {
    _width: number;
    _height: number;
    invalidated: boolean;
    dropdown: PlayerDropdown;
    header: {
        titleField: string;
        hintField: PIXI.Text;
    };
    killsTitleField: PIXI.Text;
    damageTitleField: PIXI.Text;
    deathsTitleField: PIXI.Text;
    ratioTitleField: PIXI.Text;
    skillTitleField: PIXI.Text;
    table: PIXI.Container<PIXI.ContainerChild>;
    tableHeader: PIXI.Graphics;
    rows: any;
    rowLabel: OneVOneRowLabel;
    constructor();
    validate(): void;
    reset(): void;
    hide(): void;
    updateTeamPoints(): void;
    addClient(a: any): void;
    displayDropdown(a: any): void;
    hideDropdown(): void;
    removeClient(a: any): void;
    displayClientInfo(a: any): void;
    hideClientInfo(): void;
    moveClientInfo(a: any): void;
    updateClient(a: any): void;
    update(): void;
    getWidth(): number;
    getHeight(): number;
}
declare class OneVOneLeaderboardRow extends PIXI.Sprite {
    sid: any;
    muteIdentity: any;
    name: any;
    local: any;
    title: any;
    clanId: any;
    clanName: any;
    skill: any;
    team: any;
    alive: any;
    damage: number;
    ratio: number;
    interactive: boolean;
    kills: any;
    deaths: any;
    level: any;
    leaderboardRow: PIXI.Sprite;
    nameField: PIXI.Text;
    killsField: any;
    damageField: any;
    deathsField: any;
    ratioField: any;
    skillField: any;
    ratingTag: PIXI.Sprite;
    skillIndex: number;
    skillTag: PIXI.Sprite;
    constructor(a: any);
    setName(a: any): void;
    setKills(a: any): void;
    setDamage(a: any): void;
    setDeaths(a: any): void;
    setSkill(a: any): void;
    updateRatio(): void;
    updateCached /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getKills(): any;
    getDeaths(): any;
    getDamage(): number;
    getRatio(): number;
    getskill(): any;
    mark(): void;
    unmark(): void;
}
declare class OneVOneRowLabel extends PIXI.Container {
    background: PIXI.Graphics;
    eventMode: string;
    interactiveChildren: boolean;
    nameFieldTitle: PIXI.Text;
    titleFieldTitle: PIXI.Text;
    skillFieldTitle: PIXI.Text;
    clanFieldTitle: PIXI.Text;
    descTitle: PIXI.Text;
    nameField: PIXI.Text;
    titleField: PIXI.Text;
    skillField: PIXI.Text;
    clanField: PIXI.Text;
    ratingTag: PIXI.Sprite | null;
    skillTag: PIXI.Sprite | null;
    constructor();
    update /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): void;
}
declare var victorypodium: {};
declare class VictoryPodium extends PIXI.Container {
    eventMode: string;
    active: boolean;
    onComplete: any;
    scene: any;
    duration: number;
    time: number;
    fadeOutAt: number;
    figures: any[];
    corpses: any[];
    blocks: any[];
    spots: any[];
    particles: any[];
    freeParticles: any[];
    topInset: number;
    nextMote: number;
    unit: number;
    height_: number;
    width_: number;
    scratch: Float32Array<ArrayBuffer>;
    riser: {
        riseAt: number;
        rise: number;
        h: number;
        offset: number;
    } | null;
    backdrop: PIXI.Graphics;
    glow: PIXI.Sprite;
    lights: PIXI.Container<PIXI.ContainerChild>;
    floor: PIXI.Graphics;
    fxBack: PIXI.Container<PIXI.ContainerChild>;
    banners: PIXI.Graphics;
    stage: PIXI.Container<PIXI.ContainerChild>;
    stageMask: PIXI.Graphics;
    backStage: PIXI.Graphics;
    backFigures: PIXI.Container<PIXI.ContainerChild>;
    pileBack: PIXI.Graphics;
    pile: PIXI.Container<PIXI.ContainerChild>;
    pileFront: PIXI.Graphics;
    frontStage: PIXI.Container<PIXI.ContainerChild>;
    frontFigures: PIXI.Container<PIXI.ContainerChild>;
    props: PIXI.Graphics;
    flagLayer: PIXI.Container<PIXI.ContainerChild>;
    fxFront: PIXI.Container<PIXI.ContainerChild>;
    labels: PIXI.Container<PIXI.ContainerChild>;
    titleLayer: PIXI.Container<PIXI.ContainerChild>;
    title: any;
    subtitle: any;
    hint: any;
    accent: any;
    heroRaiseAt: any;
    flag: PIXI.MeshSimple | null | undefined;
    hitArea: PIXI.IHitArea | null | undefined;
    titleY: number | undefined;
    subtitleY: number | undefined;
    floorY: number | undefined;
    heroHeight: number | undefined;
    figureScale: number | undefined;
    centerX: number | undefined;
    bannersDrawn: boolean | undefined;
    moundW: number | undefined;
    moundH: number | undefined;
    moundX: number | undefined;
    moundBase: any;
    flagPoints: PIXI.Point[] | undefined;
    flagCols: number | undefined;
    constructor();
    play(a: any, b: any, c?: number): void;
    isActive(): boolean;
    skip(): void;
    finish(): void;
    clear(): void;
    destroy(a: any): void;
    buildDeathmatch(): void;
    buildTeam(): void;
    addFallen(a: any, b: any, c?: boolean): void;
    buildOverrun(): void;
    buildZombie(): void;
    createBlock /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): any;
    createFigure /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    createCorpse /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    startSurvivorCollapse(a: any): void;
    updateSurvivorCollapse /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    groundCloth /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    attachPose /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    attachArms(a: any): void;
    driveArms(a: any): void;
    applyPose /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setAim /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    destroyFigure(a: any): void;
    measureFoot(a: any): number;
    createNameTag /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Container<PIXI.ContainerChild>;
    layout(a?: number): void;
    previewScale(): number;
    layoutBlocks /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    layoutDeathmatch /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    layoutTeam /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    layoutZombie /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    moundSurface(a: any): number;
    drawFloor /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    drawBlock /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    drawRiser /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    drawBanners(a: any): void;
    drawMound(a: any): void;
    drawFlag /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    createSpot(a: any, b: any, c: any, d: any, e?: boolean): void;
    layoutSpotlights /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    spawnParticle /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] @param {any} [f] */(a: any, b?: any, c?: any, d?: any, e?: any, f?: any): any;
    updateParticles(a: any): void;
    spawnMote(): void;
    update(a: any): void;
    updateRise /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateFigure /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;

    static softTexture: any;}
declare namespace VictoryPodium {
    var NextId: number;
    var BOX_W: number;
    var BOX_H: number;
    var CHARACTER_HEIGHT: number;
    var LOW_AIM: number;
    var HIGH_AIM: number;
    var RAISE_SECONDS: number;
    var HOLD_SECONDS: number;
    var FADE_SECONDS: number;
    var MAX_TEAM_FIGURES: number;
    var MAX_SURVIVORS: number;
    var MAX_PARTICLES: number;
    var BACK_ROW_SCALE: number;
    var JOINTS: string[];
    var ARM_JOINTS: string[];
    var ARM_GAIN: number;
    var GRIP: {
        x: number;
        y: number;
    };
    var MIRROR: number[];
    var FOOT_PARTS: string[];
    var RankColors: number[];
    var CORPSE_TIERS: {
        count: number;
        spread: number;
        depth: number;
    }[];
    var MAX_CORPSES: number;
    var CorpseTier: (a: any) => number;
    var CorpseTierStart: (a: any) => number;
    var AimProgress: (a: any) => number;
    var FlagPose: (a: any, b?: any) => any;
    var CreateText: (a: any, b: any, c: any, d?: number) => any;
    var SoftTexture: () => any;
    var Hash: (a: any) => number;
    var Ease: (a: any) => number;
    var ZombieCustomization: (a: any) => {};
}
declare var hudnotices: {};
declare class NoticeCard extends PIXI.Container {
    frame: PIXI.Graphics;
    caption: PIXI.Text;
    title: PIXI.Text;
    message: PIXI.Text;
    icon: any;
    iconKey: any;
    cardWidth: any;
    cardHeight: any;
    constructor();
    setIcon /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    placeIcon /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    drawCard(a: any): void;
    drawMessage(a: any): void;
    setCardSize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static warmFonts(): void;
}
declare namespace NoticeCard {
    var RESOLUTION: number;
    var WARM_LABEL: string;
    var WARM_TITLE: string;
}
declare class HudNotices extends PIXI.Container {
    cards: any[];
    leaving: any[];
    free: any[];
    comboBar: any;
    comboExpiresAt: number;
    noticeScale: number;
    lastUpdate: number;
    bottom: number;
    eventMode: string;
    constructor(a: any);
    setLayout /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    show(a: any, b?: number): void;
    isComboShown(a: any): boolean;
    makeRoom(a: any): void;
    showCombo(a?: number): void;
    dismiss(a: any): void;
    clear(): void;
    release /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    update(a: any): void;
    place(a: any, b?: number): void;
    static approach /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
}
declare namespace HudNotices {
    var MAX_SHOWN: number;
    var LIFETIME_MS: number;
    var DISPLACED_MS: number;
    var FADE_MS: number;
    var OLDER_SCALE: number;
    var OLDER_ALPHA: number;
    var GAP: number;
    var CARD_MIN_WIDTH: number;
    var CARD_MAX_WIDTH: number;
    var CARD_HEIGHT: number;
    var MESSAGE_MIN_WIDTH: number;
    var MESSAGE_MAX_WIDTH: number;
    var MESSAGE_HEIGHT: number;
    var COMBO_HEIGHT: number;
}
declare class Hud extends PIXI.Container {
    manager: any;
    keyboardMapping: {};
    numSpectators: number;
    replay: boolean;
    specMode: boolean;
    comboBar: PIXI.Container<PIXI.ContainerChild>;
    onKeyDownListener: (a: any) => void;
    onKeyUpListener: (a: any) => void;
    mode: any;
    helpImageFirstDisplay: boolean;
    damageGraphic: DamageVignette;
    statusBar: PIXI.Container<PIXI.ContainerChild>;
    statusBarCompact: boolean;
    healthBar: HealthBar;
    jetBar: JetBar;
    ammoBar: AmmoBar;
    goldCount: GoldCount;
    actionTable: ActionTable;
    feedNames: Map<any, any>;
    gameoverDisplay: GameoverDisplay;
    weaponMenu: WeaponMenu;
    weaponMenuPrefersMinimized: boolean;
    weaponMenuTransitionInterval: number | null;
    weaponMenuDisplayState: string;
    localPlayerAlive: boolean;
    activeSecondaryWeapon: {
        itemId: any;
        customTexture: null;
    } | null;
    activePrimaryWeapon: {
        itemId: any;
        customTexture: null;
    } | null;
    minimizedWeaponMenu: MinimizedWeaponMenu;
    leaderboardUpdateInterval: number;
    notices: HudNotices;
    hideHelpImageInterval: any;
    displayHelpImageInterval: any;
    helpImage: PIXI.Container<PIXI.ContainerChild>;
    escapeMenu: EscapeMenu;
    statusBarShadow: PIXI.Graphics | undefined;
    statusBarFrame: PIXI.Graphics | undefined;
    statusBarToggleEnabled: boolean | undefined;
    statusBarToggle: PIXI.Container<PIXI.ContainerChild> | undefined;
    statusBarToggleLabel: PIXI.Text | undefined;
    hideHud: boolean | undefined;
    connectionWarning: PIXI.Container<PIXI.ContainerChild> | undefined;
    zombieWaveStatus: PIXI.Container<PIXI.ContainerChild> | undefined;
    zombieWaveStatusCompact: any;
    zombieWaveEnded: boolean | undefined;
    zombieWavePreparing: any;
    zombieWavePreparingTimeout: number | null | undefined;
    zombieWaveFrame: PIXI.Graphics | undefined;
    zombieWaveTitle: PIXI.Text | undefined;
    zombieWaveValue: PIXI.Text | undefined;
    zombieWaveTimer: PIXI.Text | undefined;
    spiderSpectator: boolean | undefined;
    spiderMode: any;
    weaponMenuTimeout: number | null | undefined;
    spectatorBar: PIXI.Graphics | undefined;
    spectatorBarText: PIXI.Text | undefined;
    spectatorText: PIXI.Text | undefined;
    readyBarText: PIXI.Text | null | undefined;
    readyBar: any;
    leaderboard: Leaderboard1V1 | LeaderboardCTF | LeaderboardDB | LeaderboardDM | LeaderboardTDM | LeaderboardTR | undefined;
    flagAlert: FlagAlert | undefined;
    victoryPodium: any;
    flagTeam: any;
    constructor(a: any);
    createStatusBarFrame(): void;
    drawStatusBarFrame(): void;
    createStatusBarToggle(): void;
    applyDisplaySettings(): void;
    applyChildDisplaySettings(a: any): void;
    positionStatusBarToggle(): void;
    setStatusBarCompact(a: any): void;
    isTouch(): boolean;
    controlSettings(): any;
    layoutActionTable(): void;
    layoutConsole(): void;
    layoutStatusBar(): void;
    createConnectionWarning(): void;
    layoutConnectionWarning(): void;
    layoutFlagAlert(): void;
    shutdownNoticeTop(): number;
    setConnectionProblem(a: any): void;
    createZombieWaveStatus(): void;
    setZombieWaveStatusCompact(a: any): void;
    centerZombieWaveText(): void;
    layoutZombieWaveStatus(): void;
    updateZombieWaveStatus(a: any): void;
    createControlsPanel(): PIXI.Container<PIXI.ContainerChild>;
    refreshControlsPanel(a?: PIXI.Container<PIXI.ContainerChild>): void;
    layoutControlsPanel(): void;
    displayHelpImage(): void;
    hideHelpImage(): void;
    displayEscapeMenu(): void;
    hideEscapeMenu(): void;
    setMuted(a: any): void;
    onKeyDown(a: any): void;
    onKeyUp(a: any): void;
    clearSpectatorNotice(): void;
    dismissSpectatorBanner(): void;
    applySpecSetup(a?: boolean): void;
    drawSpectatorBar(): void;
    dismissReadyBar(): boolean;
    onReadyBarSelected(): void;
    enableReadyBar(): void;
    setReadyBarHover(a: any): void;
    applyPlayerSetup(): void;
    setGameMode(a: any): void;
    onDisplayProfile(a: any): void;
    updateTeamScore(a: any): void;
    updateTopListing(a: any): void;
    updateTRScore(): void;
    onPlayerState(a: any): void;
    setAvailableItems(a: any): void;
    displayWeaponMenu(a: any, b?: boolean): void;
    canDisplayWeaponMenu(): boolean;
    clearWeaponMenuTransition(): void;
    getExpandedWeaponMenuLayout(): {
        x: number;
        y: number;
        scale: number;
    };
    getMinimizedWeaponMenuLayout(): {
        x: number;
        y: number;
        scale: number;
    };
    layoutWeaponMenus(): void;
    refreshMinimizedWeaponMenu(): void;
    createActiveWeaponDescriptor(a: any, b?: any): {
        itemId: any;
        customTexture: null;
    } | null;
    rememberSelectedWeapon(a: any): void;
    rememberActiveWeapon /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    hideWeaponMenus(): void;
    displayMinimizedWeaponMenu(): void;
    minimizeWeaponMenu(): void;
    expandWeaponMenu(): void;
    animateWeaponMenuTransition(a: any): void;
    displayDeathWeaponMenu(): void;
    isPointInsideDisplayObject /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    isEventFromDisplayObject /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    blocksGameInput(a: any): boolean;
    onPlayerSpawn(): void;
    isBotActor(a: any): boolean;
    isZombieActor(a: any): boolean;
    getHudActorName(a: any): any;
    getHudActorColor(a: any, b?: number): number;
    isLeaderboardActor(a: any): boolean;
    updateLeaderboardClient(a: any): void;
    onPlayerDeath(a: any): void;
    onPlayerLife(a: any): void;
    onPlayerCombo(a: any): void;
    setJet /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setHealth(a: any): void;
    setItemStatus /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateShotCooldown(a: any): void;
    registerKill(): void;
    registerScore(a: any): void;
    registerDbRoundWin(a: any): void;
    onGameobjectAdded(): void;
    updateTeamStats(a: any): void;
    onModelState(): void;
    setGameoverState(a: any): void;
    setLeaderboard(): void;
    showVictoryPodium /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    getVictoryPodiumInset(): number;
    updateVictoryPodium(a: any): void;
    updateFlagHolders /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    updateNotices(a?: number): void;
    isVictoryPodiumActive(): boolean;
    skipVictoryPodium(): boolean;
    hideVictoryPodium(): void;
    reset(): void;
    emptyLeaderboard(): void;
    setGameoverCount(a: any): void;
    setPlayMode(): void;
    getBottomNoticeY(a: any): number;
    layoutNotices(): void;
    showSplash(a: any, b: any, c: any, d?: {}): void;
    showKillSplash(a: any, b: any, c: any, d: any, e?: boolean): void;
    showFlagSplash /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    displayObjectiveMessage(a: any): void;
    textBarMessage /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    showMessage(a: any, b: any, c?: any): void;
    displayScoredBy(a: any): void;
    displayDbRoundWon(a: any): void;
    displayTrackingMessage(a: any): void;
    displayKilledBy /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    displayKilled /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    displaySuicide(a: any): void;
    displayCombo(a: any): void;
    drawComboBar /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    addClient(a: any): void;
    removeClient(a: any): void;
    holdFeedName /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    addSpectator(a: any): void;
    removeSpectator(a: any): void;
    updateSpectatorText(): void;
    setSpiderMode(a: any): void;
    layoutSpectatorText(): void;
    cleanup(): void;
    onFocus(): void;
    onUpdateEnvironment(a: any): void;
}
declare namespace Hud {
    var STATUS_BAR_WIDTH: number;
    var STATUS_BAR_HEIGHT: number;
    var getTouchBinding: (a: any, { flyRing: b }: {
        flyRing: any;
    }) => any;
    var TouchBindings: {
        ctrl_jump: string;
        ctrl_move_left: string;
        ctrl_move_right: string;
        ctrl_crouch: string;
        ctrl_prone: string;
        ctrl_fly: string;
        ctrl_throw: string;
        ctrl_flag: string;
        ctrl_fire: string;
        ctrl_reload: string;
        ctrl_drop: string;
        ctrl_swap: string;
        ctrl_chat: string;
        ctrl_team_chat: string;
        ctrl_help: string;
        ctrl_weapon: string;
        ctrl_leader: string;
    };
    var TouchBindingIcons: {
        ctrl_jump: string;
        ctrl_crouch: string;
        ctrl_prone: string;
        ctrl_throw: string;
        ctrl_flag: string;
        ctrl_reload: string;
        ctrl_drop: string;
        ctrl_swap: string;
        ctrl_chat: string;
        ctrl_team_chat: string;
        ctrl_weapon: string;
        ctrl_leader: string;
    };
    var COMPACT_STATUS_BAR_WIDTH: number;
    var COMPACT_STATUS_BAR_HEIGHT: number;
    var ZOMBIE_STATUS_WIDTH: number;
    var ZOMBIE_STATUS_COMPACT_WIDTH: number;
    var ZOMBIE_TIMER_WIDTH: number;
    var ZOMBIE_STATUS_COMPACT_HEIGHT: number;
    var KILL_SPLASH_BOTTOM_SHIFT: number;
    var MESSAGE_NOTICE: string;
    var KILL_SPLASH_KILL_COLOR: number;
    var KILL_SPLASH_DEATH_COLOR: number;
    var KILL_SPLASH_BOT_COLOR: number;
    var KILL_SPREE_MIN_WIDTH: number;
    var KILL_SPREE_MAX_WIDTH: number;
    var KILL_SPREE_PRESENTATIONS: {
        double: {
            title: string;
            count: number;
            accent: number;
        };
        triple: {
            title: string;
            count: number;
            accent: number;
        };
        quad: {
            title: string;
            count: number;
            accent: number;
        };
        penta: {
            title: string;
            count: number;
            accent: number;
        };
        mega: {
            title: string;
            count: number;
            accent: number;
        };
        monster: {
            title: string;
            count: number;
            accent: number;
        };
        god: {
            title: string;
            count: number;
            accent: number;
        };
    };
    var WEAPON_MENU_TRANSITION_MS: number;
    var SpiderInstruction: () => string;
    var READY_BAR_MAX_WIDTH: number;
    var READY_BAR_HEIGHT: number;
    var GetCachedLeaderboardText: (a: any) => PIXI.Text;
}
/** @param {any} a @param {any} [b] */ declare function HudEvent(a: any, b?: any): void;
declare namespace HudEvent {
    var SELECT_ITEM: string;
    var CHANGE_KEYBOARD_LAYOUT: string;
    var MUTE_SOUND: string;
    var EXIT: string;
    var LEADERBOARD_UPDATE: string;
    var DISPLAY_PROFILE: string;
    var CLOSE_WEAPON_MENU: string;
    var MINIMIZE_WEAPON_MENU: string;
    var OPEN_WEAPON_MENU: string;
    var SIGNAL_READY: string;
}
declare class JetBar extends PIXI.Container {
    barWidth: number;
    barHeight: number;
    value: number;
    maxValue: number;
    compactLayout: boolean;
    background: PIXI.Graphics;
    energyIcon: PIXI.Sprite;
    bar: PIXI.Container<PIXI.ContainerChild>;
    numElements: number;
    elements: PIXI.Sprite[];
    valueText: any;
    constructor();
    setValue(a: any): void;
    getValue(): number;
    setMaxValue(a: any): void;
    setCompactLayout(a: any): void;
    update(): void;
    getWidth(): number;
    getHeight(): number;
}
declare namespace JetBar {
    var MAX_VALUE: number;
    var TextCacheKey: string;
}
declare class Minimap extends PIXI.Container {
    constructor();
    addObject(a: any): void;
}
declare var toucheditor: {};
declare class TouchEditor extends PIXI.Container {
    onSave: any;
    draft: any;
    selected: any;
    pointers: Map<any, any>;
    pinch: {
        distance: number;
        size: any;
    } | null;
    drag: {
        dx: number;
        dy: number;
    } | null;
    keyListener: (c: any) => void;
    surface: PIXI.Graphics;
    controls: TouchControls;
    marks: PIXI.Graphics;
    bar: PIXI.Container<PIXI.ContainerChild> | undefined;
    barBackground: PIXI.Graphics | undefined;
    buttons: {
        smaller: any;
        larger: any;
        hide: any;
        dual: any;
        claw: any;
        reset: any;
        cancel: any;
        save: any;
    } | undefined;
    labelWidth: number | undefined;
    area: {
        left: number;
        top: number;
        width: number;
        height: number;
        portrait: boolean;
        rows: number;
    } | undefined;
    plan: {
        unit: number;
        controls: any;
    } | undefined;
    crossed: Set<any> | undefined;
    static open /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    constructor(a: any, b?: any);
    static copy(a: any): {};
    createBar(): void;
    resize(): void;
    apply(): void;
    isShown(a: any): any;
    radius(a: any): number;
    drawMarks(): void;
    updateBar(): void;
    key(): any;
    change /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    pick({ x: a, y: b }: {
        x: any;
        y: any;
    }): string | null;
    press(a: any): void;
    spread(): number;
    move(a: any): void;
    release(a: any): void;
    setSize(a: any): void;
    resizeSelected(a: any): void;
    toggleHidden(): void;
    setLayout(a: any): void;
    reset(): void;
    save(): void;
    close(): void;
}
declare namespace TouchEditor {
    var STEP: number;
    var BUTTON_HEIGHT: number;
    var BAR_HEIGHT: number;
    var WIDTHS: {
        smaller: number;
        larger: number;
        hide: number;
        dual: number;
        claw: number;
        reset: number;
        cancel: number;
        save: number;
    };
    var Names: {
        movement: string;
        targeting: string;
        jump: string;
        crouch: string;
        prone: string;
        fire: string;
        throw: string;
        reload: string;
        swap: string;
        drop: string;
        flag: string;
    };
    var State: {
        flag: boolean;
        drop: boolean;
        teams: boolean;
        team: number;
        swapItem: null;
        dropItem: null;
        beltItem: null;
        beltCount: number;
        ammo: number;
        reload: number;
        jet: number;
    };
}
declare class WeaponMenuPreview {
}
declare namespace WeaponMenuPreview {
    var WIDTH: number;
    var HEIGHT: number;
    var Create: (a: any, b?: string, c?: any) => any;
}
declare class WeaponMenu extends PIXI.Graphics {
    isEmpty: boolean;
    panelWidth: number;
    panelHeight: number;
    primaryTitle: any;
    secondaryTitle: any;
    closeButton: ImgButton;
    minimizeButton: ImgButton;
    primaryItems: {};
    essentialItemSelected: boolean;
    primaryItemId: any;
    disabledCount: number;
    secondaryCount: number;
    primaryCount: number;
    secondaryItems: {};
    secondaryItemSelected: boolean;
    secondaryItemId: any;
    adblockEnabled: boolean;
    adblockArea: PIXI.Sprite | undefined;
    adblockBackground: PIXI.Graphics | undefined;
    adblockText: PIXI.Text | undefined;
    constructor();
    addItem(a: any): void;
    drawPanel(): void;
    rearrange(): void;
    refreshSelection(a?: boolean): void;
    selectItem /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace WeaponMenu {
    var LAYOUT: {
        pad: number;
        top: number;
        columns: number;
        tileWidth: number;
        tileHeight: number;
        sectionGap: number;
        radius: number;
    };
    var BACKDROP_ALPHA: number;
}
declare class MinimizedWeaponMenu extends PIXI.Container {
    panelWidth: number;
    panelHeight: number;
    interactive: boolean;
    cursor: string;
    background: PIXI.Graphics;
    slotContainer: PIXI.Container<PIXI.ContainerChild>;
    emptyText: PIXI.Text;
    restingScale: any;
    team: any;
    constructor();
    drawBackground(a: any): void;
    setRestingScale(a: any): void;
    setItems /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    normalizeWeapon /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        itemId: any;
        customTexture: any;
        equip: null;
    } | null;
    createItemSlot(a: any): PIXI.Container<PIXI.ContainerChild>;
}
declare class WeaponButton extends PIXI.Sprite {
    itemId: any;
    equip: any;
    interactive: boolean;
    cursor: string;
    cardWidth: number;
    cardHeight: number;
    hitArea: PIXI.Rectangle;
    hover: boolean;
    selected: boolean;
    graphics: PIXI.Graphics;
    lineGraphic: PIXI.Graphics;
    icon: any;
    initialScale: number;
    hoverScale: number;
    title: PIXI.Text;
    enabled: boolean;
    constructor(a: any, b: any, c?: string);
    onMouseOver(): void;
    onMouseOut(): void;
    setIconScale(a: any): void;
    select(): void;
    deselect(): void;
    drawTile(): void;
}
declare var gameattribute: {};
declare function GameAttribute(): void;
declare namespace GameAttribute {
    var SPAWN_PLAYER: number;
    var EMITTER: number;
    var BOUNDARY: number;
    var LETHAL: number;
    var DAMAGE: number;
    var HEAL: number;
    var ITEM: number;
    var REVOLUTE_JOINT: number;
    var WELD_JOINT: number;
    var GRAVITY_SCALE: number;
    var FLAG: number;
    var ACCELERATOR: number;
    var TELEPORT: number;
    var ANIMATION: number;
    var WAYPOINT: number;
    var INSERTION: number;
    var LABEL: number;
    var IMMORTAL: number;
    var FLUID: number;
    var TRANSFORM: number;
    var UV_TRANSLATE: number;
    var UV_ROTATE: number;
    var SPAWN_BOT: number;
    var SLOW: number;
    var DEFORMATION: number;
    var LIQUID: number;
    var T_TRANSFORM: number;
    var T_FLUID: number;
    var T_UV_ROTATE: number;
    var T_UV_TRANSLATE: number;
}
declare function Gold(a: any): void;
declare namespace Gold {
    var _t: {
        onAdded: {
            audio: Howl;
        }[][];
        onRemove: {
            audio: Howl;
        }[][];
        onContact: {
            audio: Howl;
        }[];
    };
    export { _t as Audio };
}
declare function Bouncyball(a: any): void;
declare namespace Bouncyball {
    var _u: {
        onContact: {
            audio: Howl;
        }[];
    };
    export { _u as Audio };
}
declare var flag: {};
declare function Flag(a: any): void;
declare namespace Flag {
    var Sprites: ({
        t: number;
        c: number;
        radius: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
        o?: undefined;
    } | {
        w?: undefined;
        h?: undefined;
        t: number;
        c: number;
        radius: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
        o: {
            x: number;
            y: number;
        };
    })[];
    var Shapes: ({
        t: number;
        c: number;
        radius: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
        o?: undefined;
    } | {
        w?: undefined;
        h?: undefined;
        t: number;
        c: number;
        radius: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
        o: {
            x: number;
            y: number;
        };
    })[];
}
declare function AK47Ammo(a: any): void;
declare namespace AK47Ammo {
    var _w: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _w as Audio };
}
declare function BarrettAmmo(a: any): void;
declare namespace BarrettAmmo {
    var _x: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _x as Audio };
}
declare function ChainsawAmmo(a: any): void;
declare namespace ChainsawAmmo {
    var _y: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _y as Audio };
}
declare function ClusterNadeBox(a: any): void;
declare namespace ClusterNadeBox {
    var _z: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _z as Audio };
}
declare function DesertEagleAmmo(a: any): void;
declare namespace DesertEagleAmmo {
    var _0: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _0 as Audio };
}
declare function FlameThrowerAmmo(a: any): void;
declare namespace FlameThrowerAmmo {
    var _6: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _6 as Audio };
}
declare function HealthBox(a: any): void;
declare namespace HealthBox {
    var _7: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _7 as Audio };
}
declare function LaserGunAmmo(a: any): void;
declare namespace LaserGunAmmo {
    var _8: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _8 as Audio };
}
declare function LinkGunAmmo(a: any): void;
declare namespace LinkGunAmmo {
    var _9: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _9 as Audio };
}
declare function MAC10Ammo(a: any): void;
declare namespace MAC10Ammo {
    var _10: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _10 as Audio };
}
declare function MinigunAmmo(a: any): void;
declare namespace MinigunAmmo {
    var _11: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _11 as Audio };
}
declare function NadeBox(a: any): void;
declare namespace NadeBox {
    var _12: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _12 as Audio };
}
declare function NadeLauncherAmmo(a: any): void;
declare namespace NadeLauncherAmmo {
    var _13: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _13 as Audio };
}
declare function PulseGunAmmo(a: any): void;
declare namespace PulseGunAmmo {
    var _14: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _14 as Audio };
}
declare function RifleAmmo(a: any): void;
declare namespace RifleAmmo {
    var _15: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _15 as Audio };
}
declare function RPGAmmo(a: any): void;
declare namespace RPGAmmo {
    var _16: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _16 as Audio };
}
declare function ShockRifleAmmo(a: any): void;
declare namespace ShockRifleAmmo {
    var _17: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _17 as Audio };
}
declare function ShotgunAmmo(a: any): void;
declare namespace ShotgunAmmo {
    var _18: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _18 as Audio };
}
declare function ShurikenBox(a: any): void;
declare namespace ShurikenBox {
    var _19: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _19 as Audio };
}
declare function SMGAmmo(a: any): void;
declare namespace SMGAmmo {
    var _20: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _20 as Audio };
}
declare function SnowballBox(a: any): void;
declare namespace SnowballBox {
    var _21: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _21 as Audio };
}
declare function X75Ammo(a: any): void;
declare namespace X75Ammo {
    var _22: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _22 as Audio };
}
declare function AK47(a: any): void;
declare namespace AK47 {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _23: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _23 as Audio };
}
declare function Annihilator(a: any): void;
declare function AnnihilatorAmmo(a: any): void;
declare function Barrett(a: any, b?: number, c?: {
    t: number;
    c: number;
    w: number;
    h: number;
    fr: number;
    re: number;
    s: boolean;
    d: number;
}[]): void;
declare namespace Barrett {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _24: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _24 as Audio };
}
declare function Dragunov(a: any): void;
declare namespace Dragunov {
    var Shapes: {
        t: number;
        c: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
        w: number;
    }[];
}
declare function BoomerangGun(a: any): void;
declare namespace BoomerangGun {
    export var Shapes: {
        t: number;
        c: number;
        v: {
            x: number;
            y: number;
        }[];
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _25: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _25 as Audio };
}
declare function Bow(a: any): void;
declare namespace Bow {
    export var Shapes: {
        t: number;
        c: number;
        v: {
            x: number;
            y: number;
        }[];
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _26: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _26 as Audio };
}
declare function Carbine(a: any): void;
declare namespace Carbine {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _27: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _27 as Audio };
}
declare function Chainsaw(a: any): void;
declare namespace Chainsaw {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _28: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _28 as Audio };
}
declare function Deagle(a: any): void;
declare function DesertEagle(a: any): void;
declare namespace DesertEagle {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _29: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _29 as Audio };
}
declare function Flakstorm(a: any): void;
declare namespace Flakstorm {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _30: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _30 as Audio };
}
declare function FlameThrower(a: any): void;
declare namespace FlameThrower {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _31: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _31 as Audio };
}
declare function LaserGun(a: any): void;
declare namespace LaserGun {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _32: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
        checkAltContact: boolean;
    };
    export { _32 as Audio };
}
declare function LinkGun(a: any): void;
declare namespace LinkGun {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _33: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _33 as Audio };
}
declare function M60(a: any): void;
declare namespace M60 {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _34: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _34 as Audio };
}
declare function MAC10(a: any): void;
declare namespace MAC10 {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _35: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _35 as Audio };
}
declare function Minigun(a: any): void;
declare namespace Minigun {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _36: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _36 as Audio };
}
declare function NadeLauncher(a: any): void;
declare namespace NadeLauncher {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _37: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _37 as Audio };
}
declare function PulseGun(a: any): void;
declare namespace PulseGun {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _38: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _38 as Audio };
}
declare function Rifle(a: any): void;
declare namespace Rifle {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _39: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _39 as Audio };
}
declare function RocketLauncher(a: any): void;
declare namespace RocketLauncher {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _40: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _40 as Audio };
}
declare function RPG(a: any): void;
declare namespace RPG {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _41: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _41 as Audio };
}
declare function ShockRifle(a: any): void;
declare namespace ShockRifle {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _42: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _42 as Audio };
}
declare function Shotgun(a: any, b?: number, c?: {
    t: number;
    c: number;
    w: number;
    h: number;
    fr: number;
    re: number;
    s: boolean;
    d: number;
}[], d?: number): void;
declare namespace Shotgun {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _43: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _43 as Audio };
}
declare function SawedOff(a: any): void;
declare namespace SawedOff {
    var Shapes: {
        t: number;
        c: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
        w: number;
        h: number;
    }[];
}
declare function GrappleGun(a: any): void;
declare namespace GrappleGun {
    var Shapes: {
        t: number;
        c: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
        w: number;
        h: number;
    }[];
}
declare function Sludger(a: any): void;
declare namespace Sludger {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _44: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _44 as Audio };
}
declare function SubmachineGun(a: any): void;
declare namespace SubmachineGun {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _45: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _45 as Audio };
}
declare function Uzi(a: any): void;
declare namespace Uzi {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _46: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _46 as Audio };
}
declare function X75(a: any): void;
declare namespace X75 {
    export var Shapes: {
        t: number;
        c: number;
        w: number;
        h: number;
        fr: number;
        re: number;
        s: boolean;
        d: number;
    }[];
    var _47: {
        onContact: {
            audio: Howl;
            delta: number;
        }[];
    };
    export { _47 as Audio };
}
declare function GhostBotDebris1(a: any): void;
declare function GhostBotDebris2(a: any): void;
declare function GhostBotDebris3(a: any): void;
declare function TinyShrapnel(a: any): void;
declare function Prefab(a: any): void;
declare namespace Prefab {
    var ProjectileFields: string[];
}
declare function AK47Bullet(a: any): void;
declare namespace AK47Bullet {
    var _48: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _48 as Audio };
}
declare function AnnihilatorMissile(a: any): void;
declare namespace AnnihilatorMissile {
    export var Update: (a: any, b?: any) => void;
    export var Explosive: {
        lethalRadius: number;
        damageRadius: number;
        radius: number;
        blast: number;
        edgePlayerImpulse: number;
    };
    var _49: {
        flight: {
            audio: Howl;
            range: number;
        };
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _49 as Audio };
}
declare const annihilatorLethalRadius = 11.16;
declare function Arrow(a: any): void;
declare namespace Arrow {
    var _50: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _50 as Audio };
}
declare function BarrettBullet(a: any, b?: number, c?: number, d?: number): void;
declare namespace BarrettBullet {
    var _51: {
        onContact: {
            audio: Howl;
        }[][];
        onAgentContact: {
            audio: Howl;
        }[];
        checkAltContact: boolean;
    };
    export { _51 as Audio };
}
declare function DragunovBullet(a: any): void;
declare namespace DragunovBullet {
    var _52: {
        onAgentContact: {
            audio: Howl;
        }[];
        checkAltContact: boolean;
    };
    export { _52 as Audio };
}
declare function Boomerang(a: any): void;
declare namespace Boomerang {
    export var Update: (a: any, b?: any) => void;
    export var projectHeading: (a: any, b?: any, c?: any, d?: any, e?: any) => any;
    var _53: {
        onContact: {
            audio: Howl;
        }[];
        onAgentContact: {
            audio: Howl;
        }[];
    };
    export { _53 as Audio };
}
declare function CarbineBullet(a: any): void;
declare namespace CarbineBullet {
    var _54: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _54 as Audio };
}
declare function DesertEagleBullet(a: any): void;
declare namespace DesertEagleBullet {
    var _55: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _55 as Audio };
}
declare function FlakShell(a: any): void;
declare namespace FlakShell {
    export var predictsImpact: (a: any, b?: any) => boolean;
    export var Explosive: {
        damage: number;
        radius: number;
        blast: number;
    };
    export var DEFAULT_TTL: number;
    var _56: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _56 as Audio };
}
declare function FlakShrapnel(a: any): void;
declare namespace FlakShrapnel {
    var _57: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _57 as Audio };
}
declare function FlameThrowerLiquid(a: any): void;
declare namespace FlameThrowerLiquid {
    var Shapes: {
        c: number;
        radius: number;
        d: number;
        fr: number;
        re: number;
        minRestitution: boolean;
    }[];
}
declare function GhostLaser(a: any): void;
declare namespace GhostLaser {
    var _58: {
        onAdded: {
            audio: Howl;
        }[];
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _58 as Audio };
}
declare function LaserGunBullet(a: any): void;
declare namespace LaserGunBullet {
    var _59: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _59 as Audio };
}
declare function LauncherNade(a: any): void;
declare namespace LauncherNade {
    var _60: {
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _60 as Audio };
}
declare function M60Bullet(a: any): void;
declare namespace M60Bullet {
    var _61: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _61 as Audio };
}
declare function MAC10Bullet(a: any): void;
declare namespace MAC10Bullet {
    var _62: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _62 as Audio };
}
declare function MinigunBullet(a: any): void;
declare namespace MinigunBullet {
    var _63: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _63 as Audio };
}
declare function PulseGunBullet(a: any): void;
declare namespace PulseGunBullet {
    export var Update: (a: any, b?: any) => void;
    var _64: {
        onContact: {
            audio: Howl;
        }[];
        checkAltContact: boolean;
    };
    export { _64 as Audio };
}
declare function RifleBullet(a: any): void;
declare namespace RifleBullet {
    var _65: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _65 as Audio };
}
declare function RLRocket(a: any): void;
declare namespace RLRocket {
    export var Update: (a: any, b?: any) => void;
    var _66: {
        onRemove: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _66 as Audio };
}
declare function RPGRocket(a: any): void;
declare namespace RPGRocket {
    export var Update: (a: any, b?: any) => void;
    var _67: {
        onRemove: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _67 as Audio };
}
declare function ShockRifleBullet(a: any): void;
declare namespace ShockRifleBullet {
    export var Update: (a: any, b?: any) => void;
    export var Steer: (a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any) => any;
    var _68: {
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _68 as Audio };
}
declare function ShotgunPellet(a: any): void;
declare namespace ShotgunPellet {
    export var Contact: {
        damage: number;
    };
    var _69: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _69 as Audio };
}
declare function SawedOffPellet(a: any): void;
declare function SludgeGlob(a: any): void;
declare namespace SludgeGlob {
    export var TTL: number;
    export var GRAVITY_SCALE: number;
    export var MIN_RADIUS: number;
    export var MAX_RADIUS: number;
    export var ChargeOf: (a: any) => number;
    export var RadiusFor: (a: any) => number;
    export var ShapesFor: (a: any) => {
        c: number;
        radius: number;
        d: number;
        fr: number;
        re: number;
    }[];
    var _70: {
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _70 as Audio };
}
declare function SludgePuddle(a: any): void;
declare namespace SludgePuddle {
    export var MIN_TTL: number;
    export var MIN_RADIUS: number;
    export var MAX_RADIUS: number;
    export var RadiusFor: (a: any) => number;
    export var FRESH_TICKS: number;
    var _71: {
        onAdded: {
            audio: Howl;
        }[][];
        onRemove: {
            audio: Howl;
        }[];
    };
    export { _71 as Audio };
    export var SettledAudio: {
        onRemove: {
            audio: Howl;
        }[];
    };
}
declare function SubmachineGunBullet(a: any): void;
declare namespace SubmachineGunBullet {
    var _72: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _72 as Audio };
}
declare function UziBullet(a: any): void;
declare namespace UziBullet {
    var _73: {
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _73 as Audio };
}
declare function X75Nade(a: any): void;
declare namespace X75Nade {
    export var Explosive: {
        damage: number;
        radius: number;
        blast: number;
        mod: string;
    };
    var _74: {
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _74 as Audio };
}
declare function ClusterNade(a: any): void;
declare namespace ClusterNade {
    var _75: {
        onAdded: {
            audio: Howl;
        }[][];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _75 as Audio };
}
declare function ClusterNadeFragment(a: any): void;
declare namespace ClusterNadeFragment {
    var _76: {
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _76 as Audio };
}
declare function Nade(a: any): void;
declare namespace Nade {
    var _77: {
        onAdded: {
            audio: Howl;
        }[][];
        onContact: {
            audio: Howl;
            delta: number;
        }[];
        onRemove: {
            audio: Howl;
        }[][];
    };
    export { _77 as Audio };
}
declare function ShurikenBlade(a: any): void;
declare namespace ShurikenBlade {
    export var Shapes: {
        t: number;
        c: number;
        v: {
            x: number;
            y: number;
        }[];
        d: number;
        fr: number;
        re: number;
    }[];
    var _78: {
        onAdded: {
            audio: Howl;
        }[][];
        onContact: {
            audio: Howl;
            delta: number;
            single: boolean;
        }[];
        checkAltContact: boolean;
    };
    export { _78 as Audio };
}
declare function SnowballProjectile(a: any): void;
declare namespace SnowballProjectile {
    var _79: {
        onAdded: {
            audio: Howl;
        }[][];
        onContact: {
            audio: Howl;
        }[][];
        checkAltContact: boolean;
    };
    export { _79 as Audio };
}
declare var modelevent: {};
/** @param {any} a @param {any} [b] */ declare function ModelEvent(a: any, b?: any): void;
declare namespace ModelEvent {
    var ENTER_FRAME: string;
    var GAMEOBJECT_ADDED: string;
    var GAMEOBJECT_UPDATED: string;
    var GAMEOBJECT_DELETED: string;
    var CORPSE_DESPAWNED: string;
    var PROJECTILE_BURST: string;
    var PROJECTILE_RESUMED: string;
    var PROJECTILE_CONFIRMED: string;
    var GAMEOBJECT_CONTACT: string;
    var PAINT_LINE: string;
    var PAINT_IMPACT: string;
    var UPDATE_LABEL: string;
    var REMOVE_LABEL: string;
    var SAVE_MAP: string;
    var PLAYER_STATE: string;
    var AGENT_STATE: string;
    var PLAYER_ACTION: string;
    var PLAYER_TELEPORT: string;
    var MODEL_STATE: string;
    var ENERGY_RADIUS: string;
    var PLAYER_DEATH: string;
    var PLAYER_SPAWN: string;
    var PLAYER_LIFE: string;
    var CLEAR: string;
    var PLAYER_KILL: string;
    var PLAYER_SCORE: string;
    var CREATE_EFFECT: string;
    var PLAYER_COMBO: string;
    var PLAYER_SPREE: string;
    var UPDATE_ENVIRONMENT: string;
    var FOCUS: string;
    var MESSAGE: string;
    var DB_ROUND_END: string;
    var INITIAL: string;
    var SUBMERGE: string;
    var SURFACE: string;
    var WATER_ENTRY: string;
    var ZOMBIE_WAVE: string;
}
declare var rayparticle: {};
declare class RayParticle {
    m_type: 3;
    cat: number;
    mask: any;
    id: any;
    pos: any;
    vel: any;
    d: number;
    fr: number;
    re: number;
    ld: number;
    gs: number;
    wd: number;
    gi: number;
    r: number;
    constructor(a: any, b?: number, c?: number, d?: number, e?: number, f?: number, g?: number, h?: number, k?: number, l?: number, m?: number, n?: number, p?: any);
}
declare var shapeplayer: {};
declare class ShapePlayer {
    static Create /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
}
declare var shapezombie: {};
declare class ShapeZombie {
    static Create /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
}
declare var shapecircle: {};
declare class ShapeCircle {
    static Create /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
}
declare var shaperectangle: {};
declare class ShapeRectangle {
    static Create /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
}
declare var shapecompound: {};
declare class ShapeCompound {
    static Create /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
}
declare namespace ShapeCompound {
    var PolyBuffer: {
        x: number;
        y: number;
    }[];
}
declare var bodyfactory: {}, b2Vec2: any, b2AABB: any;
declare var BodyFactory: {
    forWorld: (a: any) => any;
    free: (a: any) => any;
    createBody: (a: any) => any;
    getBodyDef: (a: any) => any;
    createRagdoll: (a: any, b: any, c?: number) => {
        scale: number;
    };
    joinBodies: (a: any, b?: any, c?: any, d?: any, e?: any, f?: any, g?: any, h?: any) => any;
    weldJoinBodies: (a: any, b?: any, c?: any, d?: any, e?: any) => any;
    createJoint: (a: any, b?: any, c?: any, d?: any, e?: any) => any;
} & {
    ShapeMap: (typeof ShapeCircle | null)[];
};
declare var playerevent: {}, PlayerEvent: {
    WIN_DM: string;
    WIN_CTF: string;
    LOSE_DM: string;
    LOSE_CTF: string;
    WIN_TDM: string;
    LOSE_TDM: string;
    WIN_DB: string;
    LOSE_DB: string;
    WIN_BR: string;
    LOSE_BR: string;
    KILL: string;
    DEATH: string;
    SCORE: string;
    DOUBLE: string;
    TRIPLE: string;
    QUAD: string;
    PENTA: string;
    MEGA: string;
    MONSTER: string;
    GOD: string;
    SPREE: string;
    SELF: string;
    TEAM: string;
    HEAD: string;
    FIRST: string;
    GOLD: string;
    WIN_DB_MATCH: string;
};
declare var predictioncontroller: {};
declare class PredictionController {
    manager: any;
    enabled: boolean;
    smallCorrection: any;
    snapCorrection: any;
    smoothCorrectionLimit: number;
    projectedSnapAvoidanceLimit: number;
    baseWalkForce: any;
    walkForce: any;
    walkMaxSpeed: any;
    groundRollSpeedMultiplier: any;
    moveStartBoost: any;
    moveStartBoostEndSpeed: any;
    walkTurnMultiplier: any;
    walkTurnMinSpeed: any;
    crouchTurnForceMultiplier: any;
    jumpAcceleration: any;
    proneJetHorizontalForce: any;
    proneJetVerticalForce: any;
    proneJetAirVerticalMultiplier: any;
    proneJetLiftForce: any;
    proneFlightFriction: any;
    proneFlightFrictionFadeMs: any;
    proneStationaryFriction: any;
    proneSlideFriction: any;
    proneSlideBrakeFriction: any;
    proneSlideSpeed: any;
    jetUpForce: any;
    jetDownForce: any;
    swimForceMultiplier: any;
    swimJetForceMultiplier: any;
    swimProneJetForceMultiplier: any;
    swimProneThrust: any;
    pendingProjectionWindowMs: any;
    pendingProjectionTimeScale: any;
    maxPendingProjection: any;
    maxInputHistory: any;
    serverTickMs: any;
    groundPredictionStableTicks: any;
    inputHistory: any[];
    motionStates: any[];
    movementInputs: any[];
    movement: any;
    confirmedRollUntilTick: number;
    walkHistory: Float64Array<ArrayBuffer>;
    walkHistoryCursor: number;
    walkHistoryCount: number;
    walkStepBody: any;
    receivedInputAck: boolean;
    jetInputSeq: number;
    jetInputHeld: boolean;
    jumpDelay: number;
    jumpAnimation: number;
    allowNextJump: number;
    objectiveThrowHeld: boolean;
    groundContactTicks: number;
    groundContactTickAccumulatorMs: number;
    previousHorizontalForce: number;
    proneFlightLowFriction: boolean;
    proneFlightFrictionFadeElapsedMs: number;
    stats: {
        predictedInputs: number;
        pendingInputs: number;
        ignoredSmallCorrections: number;
        smoothedCorrections: number;
        snappedCorrections: number;
        maxCorrectionDistance: number;
        maxRawCorrectionDistance: number;
        staleCorrectionDrops: number;
        projectedCorrections: number;
        avoidedSnapCorrections: number;
        cappedProjectedCorrections: number;
        skippedProjectionIncreasedCorrection: number;
        maxPendingProjectionDistance: number;
    };
    movementSeq: number | undefined;
    movementKeys: any;
    pendingJump: boolean | undefined;
    lastJumpHeld: boolean | undefined;
    movementBase: any;
    authoritativeMovementAnimations: any;
    movementContext: {
        input: {};
    } | undefined;
    movementSignature: any;
    platformPose: {
        x: number;
        y: number;
        u: number;
        v: number;
    } | undefined;
    ropeError: {
        x: number;
        y: number;
        u: number;
        v: number;
    } | undefined;
    ropeBefore: {
        x: number;
        y: number;
        u: number;
        v: number;
    } | undefined;
    walkStepDirection: number | null | undefined;
    walkStepX: any;
    walkStepY: any;
    walkStepVelocity: any;
    walkStepVelocityY: any;
    flagInput: {
        W: number;
        S: number;
    } | undefined;
    constructor(a: any, b?: {});
    reset(): void;
    clearCorrection(): void;
    recordInput /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    clearCommandHistory(): void;
    resetMovementPrediction(): void;
    predictMovement(a: any, b: any, c: any, d?: any): any;
    applyMovementPose(a: any, b?: any): any;
    commandStateIndex(a: any): number;
    reconcileMovement(a: any, b?: number): any;
    recordCommandState(a: any): void;
    bridgeCommandStates /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    recordReferencePlatform(a: any): void;
    static isNearPlatform /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    reconcileCommandState /** @param {any} a @param {any} [c] */(a: any, b?: number, c?: any): any;
    reconcileBlast /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    trimInputHistory(a: any): void;
    applyLocalPrediction(a: any): void;
    recordLocalMotion /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    replayWalkingMotion(a: any): any;
    getPredictedForce(a: any, b: any, c?: {}): {
        x: number;
        y: number;
    };
    getPredictedCrouchForce /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    isHoldingObjectiveThrow /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    getPredictedGroundRollForce(a: any, b: any, c?: any): number;
    isPredictedStandingJetActive /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    prepareJetPrediction /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    acceptAuthoritativeJetState /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    reconcileJetFuel /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    applyPredictedProneForce /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    isPredictedProneJetActive /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    getPredictedProneSlideBrakeAmount /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    getPredictedProneSlideFriction /** @param {any} a @param {any} [b] */(a: any, b?: any): number | null;
    getPredictedProneFlightFriction /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    acceptAuthoritativeUpdate /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    getMovementInput(): {
        W: number;
        S: number;
    } | null;
    isMovementInputActive(a: any): boolean;
    getVelocityX(a: any): number;
    updatePredictedGrounded /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    resetGroundContactPrediction(): void;
    hasGroundContact(a: any): boolean;
    getPredictedHorizontalForce(a: any, b: any, c: any, d: any, e?: any, f?: any): any;
    getPredictedJumpHorizontalForce /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    getLatencyCompensatedTarget /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    capProjectedCorrectionForSmoothing /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): {
        x: any;
        y: any;
    } | null;
    getPendingInputAgeMs(): number;
    getCurrentPhysicsPosition(a: any): {
        x: number;
        y: number;
    } | null;
    getPhysicsRatio(): number;
    isGrounded(a: any): boolean;
    withoutPosition(a: any): any;
    withPosition /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    static finiteOrZero(a: any): number;
    static clampDeltaMs(a: any): number;
    static distance /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
}
declare namespace PredictionController {
    var MAX_MOTION_STATES: number;
    var JET_FUEL_PER_TICK: number;
    var PLATFORM_FRAME_MARGIN: number;
    var PLATFORM_FRAME_HEIGHT: number;
}
declare class LocalMovementPrediction {
    static fromAnimations(a?: {}, b?: number): {
        prone: boolean;
        proneIn: number;
        proneOut: any;
        proneForceBlocked: boolean;
        rolling: number;
        rollDir: number;
        hasRolled: boolean;
        flip: boolean;
        crouched: boolean;
        facing: number;
        facingLeft: boolean;
        xHeld: boolean;
        pendingProne: boolean;
        pose: string;
        crawl: boolean;
        jet: boolean;
        jumpTicks: number;
        jumpAnimCount: number;
        rollPower: number;
        reverseRollTicks: number;
    };
    static rollDirection(a: any): -1 | 0 | 1;
    static step /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    static animations /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): null;

    static ids: any;}
declare namespace LocalMovementPrediction {
    var keys: string[];
}
declare var team: {};
declare function Team(a: any): void;
declare namespace Team {
    var Names: string[];
    var Colors: string[];
    var HexColors: number[];
    var LabelColors: number[];
    var Palette: {
        colors: string[];
        hex: number[];
        labels: number[];
    };
    var SkinNames: string[];
    var applyColors: (a: any) => void;
    var getHudTextColor: (a: any, b?: number) => number;
}
declare var bannotice: {};
declare class BanNotice extends PIXI.Container {
    ban: any;
    eventMode: string;
    background: PIXI.Graphics;
    icon: any;
    title: any;
    reason: any;
    duration: any;
    scope: any;
    areaWidth: any;
    areaHeight: any;
    hitArea: PIXI.IHitArea | null | undefined;
    constructor();
    setBan(a: any, b?: number): void;
    setArea /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    layout(): void;
    static durationText(a: any, b?: number): string;
    static remaining(a: any): any;
}
declare namespace BanNotice {
    var SCOPE: string;
}
declare var catalogpanel: {};
declare class CatalogPanel extends PIXI.Container {
    panelWidth: number;
    panelHeight: number;
    interactive: boolean;
    background: any;
    closeButton: ImgButton;
    summary: any;
    surface: CatalogSurface;
    constructor();
    createLabel /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    show(): void;
    hide(): void;
}
declare namespace CatalogPanel {
    var CLOSE: string;
}
declare class CatalogSurface extends MapMenuSurface {
    service: ServerService;
    entries: any[];
    query: string;
    category: string;
    selectedId: any;
    tabs: any;
    search: any;
    list: any;
    detail: any;
    abort: AbortController | undefined;
    rows: any[] | undefined;
    constructor(a: any, b?: any);
    show(): void;
    load(): Promise<void>;
    hide(): void;
    status(a: any): void;
    renderTabs(): void;
    visibleEntries(): any[];
    renderList(): void;
    subtitle(a: any): any;
    image(a: any, b?: boolean): HTMLImageElement | null;
    select(a: any, b?: boolean): void;
    onKey(a: any): void;
    static textureImage(a: any): any;
    static spriteImage(a: any): any;
    static installStyles(): void;

    static spriteCache: Map<any, any>;
    static textureCache: Map<any, any>;}
declare namespace CatalogSurface {
    var CATEGORY_ORDER: string[];
    var LABELS: {
        "": string;
        Weapon: string;
        Item: string;
        Currency: string;
        Character: string;
        Map: string;
    };
    var SINGULAR: {
        Weapon: string;
        Item: string;
        Currency: string;
        Character: string;
        Map: string;
    };
    var KEY_STATS: (string | string[])[][];
}
declare var settingsform: {};
declare class SettingRow extends PIXI.Container {
    rowWidth: any;
    hovered: boolean;
    enabled: boolean;
    onChange: any;
    highlight: PIXI.Graphics;
    label: any;
    hint: any;
    textHeight: any;
    rowHeight: number;
    eventMode: PIXI.EventMode | undefined;
    cursor: PIXI.Cursor | (string & {}) | undefined;
    hitArea: PIXI.IHitArea | null | undefined;
    constructor(a: any, b?: any, c?: any, d?: any);
    static createText(a: any, b: any, c: any, d?: any): any;
    placeText(a: any): void;
    makeInteractive(a?: number): void;
    drawHighlight(a?: boolean): void;
    draw(): void;
    setEnabled(a: any): void;
}
declare namespace SettingRow {
    var PAD: number;
    var MARGIN: number;
    var MIN_HEIGHT: number;
}
declare class SettingToggle extends SettingRow {
    value: boolean;
    track: PIXI.Graphics;
    state: any;
    constructor(a: any, b?: any, c?: any);
    setValue(a: any): void;
    draw(): void;
}
declare namespace SettingToggle {
    var WIDTH: number;
    var HEIGHT: number;
}
declare class SettingSlider extends SettingRow {
    min: any;
    max: any;
    step: any;
    format: any;
    value: any;
    pointerId: number | null;
    trackY: any;
    trackWidth: number;
    valueText: any;
    track: PIXI.Graphics;
    constructor(a: any, b: any, c: any, { min: d, max: e, step: f, format: g }: {
        format: any;
        max: any;
        min: any;
        step: any;
    });
    cancelDrag(): void;
    drag(a: any): void;
    setValue(a: any): void;
    draw(): void;
}
declare namespace SettingSlider {
    var KNOB: number;
}
declare class SettingChoice extends SettingRow {
    value: any;
    buttons: any;
    optionWidth: any;
    constructor(a: any, b?: any, c?: any, d?: any, e?: any);
    setValue(a: any): void;
    draw(): void;
}
declare namespace SettingChoice {
    var HEIGHT: number;
}
declare class SettingsCard extends PIXI.Container {
    cardWidth: any;
    cardHeight: number;
    background: PIXI.Graphics;
    title: any;
    constructor(a: any, b?: any);
    addRow(a: any): any;
    addColumns(a: any): void;
    addNote(a: any): any;
    drawFrame(): void;
}
declare namespace SettingsCard {
    var HEADING: number;
    var GAP: number;
}
declare class SettingsPage extends PIXI.Container {
    settings: any;
    defaults: any;
    tabWidth: any;
    columnWidth: number;
    contentHeight: number;
    fields: any[];
    constructor(a: any, b?: any, c?: any);
    addToggle(a: any, b: any, c: any, d?: string, e?: boolean): any;
    addSlider(a: any, b: any, c: any, d: any, e?: string): any;
    bindField(a: any, b: any, c?: boolean): any;
    refresh(): void;
    syncState(): void;
    snapshot(): {};
    restore(a: any): void;
    reset(): void;
    replace /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    placeColumns /** @param {any} a @param {any} [b] */(a: any, b?: any): number;
    show(): void;
    hide(): void;
}
declare namespace SettingsPage {
    var CHANGE: string;
    var REPLACED: string;
    var STATUS: string;
    var percent: (a: any) => string;
}
declare var keyinput: {};
declare class KeyInput extends SettingRow {
    id: any;
    actionName: any;
    key: string;
    listening: boolean;
    capturedKey: string;
    cap: PIXI.Graphics;
    keyText: any;
    constructor(a: any, b?: any, c?: any);
    setKey(a: any): void;
    setListening(a: any, b?: string): void;
    draw(): void;
}
declare namespace KeyInput {
    var HEIGHT: number;
    var CAP_WIDTH: number;
    var CAP_HEIGHT: number;
}
declare var controlstab: {};
declare class ControlsTab extends SettingsPage {
    keyRows: any[];
    capture: {
        row: any;
        byTouch: boolean;
        keys: never[];
        timeout: null;
    } | null;
    keyListener: (c: any) => void;
    mouseListener: (c: any) => void;
    preset: SettingChoice;
    movementCard: any;
    combatCard: any;
    interfaceCard: any;
    constructor(a: any, b?: any);
    createKeyCard /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    hide(): void;
    refresh(): void;
    snapshot(): {
        keyBindings: any;
    };
    restore(a: any): void;
    reset(): void;
    onRowPressed(a: any): void;
    startCapture(a: any, b?: boolean): void;
    cancelCapture(): void;
    endCapture(): void;
    onCaptureKey(a: any): void;
    onCaptureMouse(a: any): void;
    captureKey(a: any): void;
    bindKey /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    showStatus(a: any, b?: boolean): void;
    static acceptsMouse(a: any): boolean;
}
declare namespace ControlsTab {
    var SECOND_KEY_MS: number;
}
declare var editorspanel: {};
declare class EditorsPanel extends PIXI.Container {
    interactive: boolean;
    background: any;
    closeButton: ImgButton;
    links: PIXI.Container<PIXI.ContainerChild>[];
    constructor();
    createLabel /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    createLink /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): PIXI.Container<PIXI.ContainerChild>;
}
declare namespace EditorsPanel {
    var CLOSE: string;
}
declare var feedbackpanel: {};
declare class FeedbackPanel extends PIXI.Container {
    panelWidth: number;
    panelHeight: number;
    interactive: boolean;
    background: any;
    closeButton: ImgButton;
    titleText: any;
    headerLine: PIXI.Graphics;
    titleLabel: any;
    titleField: InputField;
    descriptionLabel: any;
    descriptionField: InputField;
    statusText: any;
    submitButton: ProfileActionButton;
    constructor();
    createLabel /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    show(): void;
    hide(): void;
    onSubmitButtonReleased(): Promise<void>;
    displayStatus /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare namespace FeedbackPanel {
    var CLOSE: string;
}
declare var graphicstab: {};
declare class GraphicsTab extends SettingsPage {
    performanceMode: any;
    resolution: any;
    antiAliasing: any;
    shockwaves: any;
    webglFallback: any;
    showHud: any;
    showStatusBar: any;
    showResizeButton: any;
    showOverlayButtons: any;
    reticleLine: any;
    showThrowIndicator: any;
    contentHeight: any;
    constructor(a: any, b?: any);
    syncState(): void;
    needsReload(): boolean;
    static reloadValues /** @param {any} a @param {any} [b] */(a: any, b?: any): {};
}
declare namespace GraphicsTab {
    var Loaded: any;
}
declare var mobiletab: {};
declare class TouchLayoutCard extends PIXI.Container {
    layout: any;
    cardWidth: any;
    hovered: boolean;
    selected: boolean;
    previewWidth: number;
    previewScale: number;
    background: PIXI.Graphics;
    preview: PIXI.Container<PIXI.ContainerChild>;
    screen: PIXI.Graphics;
    icons: any;
    title: any;
    description: any;
    cardHeight: number;
    eventMode: string;
    interactiveChildren: boolean;
    cursor: string;
    hitArea: PIXI.Rectangle;
    constructor(a: any, b?: any, c?: any, d?: any);
    refresh(a: any): void;
    drawFrame(): void;
}
declare namespace TouchLayoutCard {
    var SCREEN: {
        left: number;
        top: number;
        width: number;
        height: number;
        portrait: boolean;
        rows: number;
    };
}
declare class MobileTab extends SettingsPage {
    layoutCards: TouchLayoutCard[];
    flyRing: any;
    aimFire: any;
    editButton: ProfileActionButton | undefined;
    editor: any;
    constructor(a: any, b?: any);
    createEditRow(): PIXI.Container<PIXI.ContainerChild>;
    addLayoutToggle /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    syncState(): void;
    setLayout(a: any): void;
    editLayout(): void;
    hide(): void;
    snapshot(): {};
    reset(): void;
}
declare namespace MobileTab {
    var KEYS: string[];
}
declare var soundtab: {};
declare class SoundTab extends SettingsPage {
    volumeSlider: any;
    ambientToggle: any;
    deathSoundsToggle: any;
    constructor(a: any, b?: any);
    syncState(): void;
}
declare var settingspanel: {};
declare class SettingsPanel extends PIXI.Container {
    settings: any;
    interactive: boolean;
    panelWidth: any;
    panelHeight: any;
    contentX: number;
    contentY: number;
    footerY: number;
    viewportWidth: number;
    viewportHeight: number;
    thumbHeight: number;
    maxScroll: number;
    scrollOffset: number;
    undo: {
        page: ControlsTab | GraphicsTab | MobileTab | SoundTab;
        previous: any;
    } | null;
    activeTab: any;
    contentPointerId: number | null;
    scrollPointerId: number | null;
    message: string;
    messageWarning: boolean;
    background: any;
    titleText: PIXI.Text;
    closeButton: ImgButton;
    controlsTab: ControlsTab;
    mobileTab: MobileTab;
    graphicsTab: GraphicsTab;
    soundTab: SoundTab;
    pages: {
        [x: number]: ControlsTab | GraphicsTab | MobileTab | SoundTab;
    };
    tabViewport: PIXI.Container<PIXI.ContainerChild> | undefined;
    tabContent: PIXI.Container<PIXI.ContainerChild> | undefined;
    tabMask: PIXI.Graphics | undefined;
    scrollTrack: PIXI.Graphics | undefined;
    scrollThumb: PIXI.Graphics | undefined;
    scrollDragOffset: number | undefined;
    contentDragY: number | undefined;
    contentDragOffset: number | undefined;
    contentDragged: boolean | undefined;
    tabButtons: any;
    doneButton: ProfileActionButton | undefined;
    resetButton: ProfileActionButton | undefined;
    privacyButton: ProfileActionButton | undefined;
    chatRulesButton: ProfileActionButton | undefined;
    statusText: any;
    shown: boolean | undefined;
    constructor(a: any, b?: any);
    createViewport(): void;
    createTabs(): void;
    drawTabs(): void;
    createFooter(): void;
    updateFooter(): void;
    setMessage(a: any, b?: boolean): void;
    show(): void;
    hide(): void;
    displayTab(a: any, b?: boolean): void;
    setScrollOffset(a: any): void;
    dragScroll(a: any): void;
    isSliderDragged(): boolean;
    onReset(): void;
    onDone(): void;
    onSettingChanged(a: any): void;
    applySound(a: any): void;
    applyDisplay(a: any): void;
    applyControls(a: any): void;
}
declare namespace SettingsPanel {
    var Tabs: {
        GRAPHICS: string;
        CONTROLS: string;
        MOBILE: string;
        SOUND: string;
    };
    var DRAG_THRESHOLD: number;
}
declare var slider: {};
declare class Slider extends PIXI.Container {
    id: any;
    labelText: any;
    range: any;
    min: any;
    value: number;
    size: number;
    round: boolean;
    pointerId: any;
    onMouseMoveListener: ((a: any) => void) | null;
    background: PIXI.Graphics;
    sliderButton: PIXI.Graphics;
    label: PIXI.Text;
    valueLabel: PIXI.Text;
    volumeMinLabel: PIXI.Text;
    volumeMaxLabel: PIXI.Text;
    mouseDownListener: any;
    constructor(a: any, b: any, c: any, d: any, e: any, f?: number);
    onMouseDown(a: any): void;
    onMouseMove(a: any): void;
    getOutputValue(): any;
    onMouseUp(a: any): void;
    updateSliderButtonPosition(): void;
    setValue(a: any): void;
    globalToValue(a: any): any;
}
declare namespace Slider {
    var CHANGE: string;
}
declare var levelbar: {};
declare class LevelBar extends PIXI.Container {
    ox: number;
    w: number;
    trackY: number;
    trackHeight: number;
    frame: PIXI.Graphics;
    background: PIXI.Graphics;
    bar: PIXI.Graphics;
    marker: PIXI.Graphics;
    previousText: PIXI.Text;
    previousXpText: PIXI.Text;
    currentText: PIXI.Text;
    nextText: PIXI.Text;
    nextXpText: PIXI.Text;
    constructor(a?: number);
    load /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
}
declare namespace LevelBar {
    var XPToLevel: (a: any) => number;
}
declare var menu: {};
declare class Menu extends PIXI.Container {
    container: PIXI.Container<PIXI.ContainerChild>;
    lobby: PIXI.Container<PIXI.ContainerChild>;
    topContainer: PIXI.Container<PIXI.ContainerChild>;
    active: boolean;
    updating: boolean;
    guestMode: boolean;
    visualizerLoadVersion: number;
    newsKey: string;
    newsFlashText: string;
    rewardCount: number;
    accountAvatar: {
        thumbnail: Thumbnail;
        view: PIXI.Sprite;
    } | null;
    banNotice: BanNotice;
    topBand: PIXI.Graphics | undefined;
    menuLogo: PIXI.Sprite | undefined;
    topDividers: PIXI.Graphics | undefined;
    gameStatsLight: any;
    gameStatsPlayers: any;
    gameStats: any;
    newsFlash: any;
    newsIcon: SubmenuButton;
    newsDot: any;
    chatIcon: PIXI.Container<PIXI.ContainerChild> | undefined;
    supportIcon: PIXI.Container<PIXI.ContainerChild> | undefined;
    topDiscordIcon: PIXI.Container<PIXI.ContainerChild> | undefined;
    topLoginButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    topRegisterButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    accountChip: PIXI.Container<PIXI.ContainerChild> | undefined;
    accountMenu: PIXI.Container<PIXI.ContainerChild> | undefined;
    winterLights: WinterLights | undefined;
    actionPanel: PIXI.Graphics | undefined;
    playHeading: any;
    playRules: PIXI.Graphics | undefined;
    playTitle: any;
    playSubtitle: any;
    regionIcon: any;
    playersIcon: any;
    modeIcon: any;
    regionLabel: any;
    playersLabel: any;
    modeLabel: any;
    playersMarks: any;
    regionCount: any;
    regionCountUnit: any;
    modeTiles: any[] | undefined;
    moreModesTile: PIXI.Container<PIXI.ContainerChild> | undefined;
    joinButton: MenuActionButton | undefined;
    pvpButton: MenuActionButton | undefined;
    serverCreateButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    serverListButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    serverContainer: PIXI.Container<PIXI.ContainerChild> | undefined;
    serverList: Dropdown | undefined;
    pingBars: any;
    pingText: any;
    pingPending: any;
    pingShown: any;
    visualizerPanel: PIXI.Graphics | undefined;
    registerHintTitle: any;
    visualizer: Visualizer | undefined;
    nameTitle: any;
    editNameButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    experienceIcon: PIXI.Sprite | undefined;
    skillIcon: PIXI.Sprite | undefined;
    nameField: InputField | undefined;
    skillText: any;
    clanText: any;
    rewardButton: PIXI.Container<PIXI.ContainerChild> | undefined;
    unlockPanel: PIXI.Container<PIXI.ContainerChild> | undefined;
    characterDivider: any;
    versionText: any;
    highlightPanels: PIXI.Graphics[] | undefined;
    highlights: MenuHighlights | undefined;
    settingsPanel: SettingsPanel | undefined;
    settingsViewport: MenuPanelViewport | undefined;
    catalogPanel: CatalogPanel | undefined;
    catalogViewport: MenuPanelViewport | undefined;
    editorsPanel: EditorsPanel | undefined;
    editorsViewport: MenuPanelViewport | undefined;
    feedbackPanel: FeedbackPanel | undefined;
    feedbackViewport: MenuPanelViewport | undefined;
    adblockArea: PIXI.Container<PIXI.ContainerChild> | undefined;
    closeAdButton: ImgButton | undefined;
    adblockBackground: PIXI.Graphics | undefined;
    adblockText: any;
    tournamentAdAt: number | undefined;
    savedGuestName: any;
    nameEditable: boolean | undefined;
    playerName: any;
    mode: any;
    playersCountX: any;
    playersCountY: any;
    guestNameSave: Promise<any> | null | undefined;
    constructor();
    createTopBar(): void;
    createTopIcon(a: any, b: any, c?: string): PIXI.Container<PIXI.ContainerChild>;
    createOutlineButton /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): PIXI.Container<PIXI.ContainerChild>;
    static bindStates(a: any): void;
    static fitText(a: any, b: any, c: any, d?: number): void;
    createAccountChip(): PIXI.Container<PIXI.ContainerChild>;
    layoutAccountChip(): void;
    fitAccountAvatar(): void;
    createAccountMenu(): PIXI.Container<PIXI.ContainerChild>;
    toggleAccountMenu(): void;
    closeAccountMenu(): void;
    setAccountAvatar(a: any): Promise<void>;
    releaseAccountAvatar(): void;
    layoutTopBar(): void;
    toggleSocialMenu(): void;
    syncChatIcon(): void;
    markNewsSeen(): void;
    createPlayPanel(): void;
    showPing(a: any): void;
    refreshPing(): Promise<void>;
    createModeTile /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): PIXI.Container<PIXI.ContainerChild>;
    createCharacterPanel(): void;
    createRewardButton(): PIXI.Container<PIXI.ContainerChild>;
    createUnlockPanel(): PIXI.Container<PIXI.ContainerChild>;
    createHighlightPanels(): void;
    createPagePanels(): void;
    createAdblockNotice(): void;
    showPanel(a: any): void;
    closePage(): void;
    updateLobbyVisibility(): void;
    hidePages(): void;
    showSettings(): void;
    showFeedback(): void;
    hideFeedback(): void;
    showEditors(): void;
    showCatalog(): void;
    hideCatalog(): void;
    hideEditors(): void;
    hideSettings(): void;
    setServerHeadline(a: any): void;
    setServerStatus(a: any): void;
    setBan(a: any): void;
    setServerData(a: any): void;
    setLobbyDataText(): void;
    layoutPlayerCounts(): void;
    refreshTournamentAdvertisement(): Promise<void>;
    selectServer(a: any): void;
    selectMostPopulatedMode(): void;
    setSelectedModeTile(a: any): void;
    onModeTileSelected(a: any): void;
    onServerListButtonReleased(): void;
    onServerCreateButtonReleased(): void;
    setPlayerData(a: any): void;
    setRankIcon /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    setNameCaption(a: any): void;
    loadVisualizerWeapons /** @param {any} a @param {any} [b] */(a: any, b?: any): Promise<void>;
    init(): void;
    showRewardButton(a?: number): void;
    hideRewardButton(): void;
    checkRewards(a?: boolean): Promise<void>;
    setMode /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    onJoinButtonReleased(): Promise<void>;
    onMainMenuButtonReleased(): void;
    onServerButtonReleased(a: any): void;
    resize(): void;
    hideItems(): void;
    showItems(): void;
    onNamefieldFocus(a: any): void;
    saveGuestName(): any;
    step(a: any): void;
    static text(a: any, b: any, c: any, d?: any): any;

    settingsIcon: SubmenuButton;
    wikiIcon: SubmenuButton;
    utilsIcon: SubmenuButton;
    editorIcon: SubmenuButton;
    feedbackIcon: SubmenuButton;}
declare namespace Menu {
    var JOIN_GAME_MODE: string;
    var JOIN_SERVER: string;
    var MODE_MAIN: string;
    var GUEST_NAME_CHANGE: string;
    var PROFILE_ACCESS: string;
    var RENAME_ACCESS: string;
    var CUSTOMIZATION_ACCESS: string;
    var SERVER_LISTING_ACCESS: string;
    var SERVER_CREATION_ACCESS: string;
    var REWARDS_ACCESS: string;
    var NEWS_ACCESS: string;
    var SETTINGS_ACCESS: string;
    var CHAT_ACCESS: string;
    var PVP_ACCESS: string;
    var LOGIN_ACCESS: string;
    var REGISTER_ACCESS: string;
    var LAYOUT_CHANGE: string;
    var NEWS_SEEN_KEY: string;
    var MAIN_WIDTH: number;
    var MAIN_HEIGHT: number;
    var PANEL_GAP: any;
    var SIDE_WIDTH: number;
    var SIDE_CONTENT: any;
    var HIGHLIGHT_WIDTH: number;
    var HIGHLIGHT_INSET: any;
    var MAIN_INSET: any;
    var CONTENT_WIDTH: number;
    var TOP_HEIGHT: any;
    var TOP_BUTTON_HEIGHT: any;
    var CHIP_AVATAR_SIZE: any;
    var CHIP_NAME_WIDTH: any;
    var TILE_HEIGHT: any;
    var TILE_WIDTH: any;
    var MORE_TILE_WIDTH: any;
    var TILE_GAP: any;
    var TILE_ICON_SIZE: any;
    var TILE_ICON_Y: any;
    var TILE_LABEL_Y: any;
    var FIELD_ICON_SIZE: any;
    var FIELD_HEIGHT: any;
    var HEADER_GAP: any;
    var HEADER_TEXT_X: any;
    var REGION_WIDTH: any;
    var COUNT_SIZE: number;
    var TILE_PLAYERS_SIZE: any;
    var TILE_PLAYERS_Y: any;
    var PING_LEVELS: number[];
    var TOP_LOGOS: {
        buymeacoffee: {
            texture: string;
            height: number;
        };
    };
    var JOIN_WIDTH: any;
    var PVP_WIDTH: any;
    var ACTION_HEIGHT: any;
    var SECONDARY_HEIGHT: any;
    var SECONDARY_GAP: any;
    var TILE_TEXT_STYLE: {
        align: string;
        lineHeight: any;
        letterSpacing: number;
    };
    var PREVIEW_SCALE: number;
    var GUEST_CAPTION: string;
    var ACCOUNT_BENEFITS: string[];
    var EXPERIENCE_ICON_SIZE: number;
    var SKILL_ICON_SIZE: number;
    var ACCOUNT_MENU_WIDTH: number;
    var MODE_TILES: string[][];
}
declare class MenuActionButton extends ProfileActionButton {
    clickInterval: any;
    clickTimeout: any;
    primary: boolean;
    cursor: string;
    slanted: boolean;
    background: any;
    menuIcon: any;
    openIcon: any;
    lockIcon: any;
    subtitle: PIXI.Text | undefined;
    locked: any;
    constructor(a: any, b: any, c: any, d: any, e?: boolean, f?: any, g?: string);
    setSubtitle(a: any): void;
    setButtonSize /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setLocked(a: any): void;
    layoutContent(): void;
    disable(): void;
    enable(): void;
    draw(): void;
    drawSlanted(): void;
    static drawStripes /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): void;
    onMouseDown(a: any): void;
    onMouseUp(a: any): void;
    withinClickInterval(): boolean;
}
declare namespace MenuActionButton {
    var SLANT: any;
}
declare function User(): void;
declare var commandconsole: {};
declare class CommandConsole extends PIXI.Container {
    settings: any;
    maxLines: any;
    targetAlpha: any;
    interactiveChildren: boolean;
    messages: any[];
    flagged: any;
    top: number;
    lines: any[];
    interpreters: any[];
    enterReleaseRequired: boolean;
    onConsoleKeyUpListener: (a: any) => void;
    active: boolean;
    textScale: number;
    chatTextSize: number;
    consoleTextScale: number;
    lineDistance: number;
    consoleInput: InputField;
    channelLabel: PIXI.Text;
    fadeInterval: number | null;
    fadeTimeout: number | null;
    fadeDelay: number | undefined;
    teamChat: boolean | undefined;
    commandMode: boolean | undefined;
    constructor();
    log(a: any, b?: number, c?: boolean, d?: any): void;
    clear(): void;
    removeMessage(a: any): void;
    createReportLine /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Container<PIXI.ContainerChild>;
    showFlag(a: any): void;
    static isOnFlag /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    keepsOpen /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    cancelFade(a?: boolean): void;
    update(): void;
    getInputY(): any;
    updateInactivePosition(): void;
    showMessagesFrom(a: any): void;
    setOrigin /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    setTextSize(a: any): void;
    startFade(): void;
    startInterval(): void;
    step(): void;
    isActive(): boolean;
    setChatChannel(a: any): void;
    setCommandMode(a: any): void;
    onConsoleKeyInput(a: any): Promise<void> | undefined;
    setActive(a: any, b?: boolean, c?: boolean): boolean;
    onConsoleInputFocus(a: any): void;
    onConsoleInput(a: any): void;
    restoreText(a: any): void;
    addInputString(a: any): void;
    reset(): void;
    linkInterpreter(a: any): void;
    unlinkInterpreter(a: any): void;
    static createText /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    static markName(a: any): string;
    static createSystemLine /** @param {any} a @param {any} [b] */(a: any, b?: any): PIXI.Container<PIXI.ContainerChild>;
    static normalizeTextSize(a: any): number;
}
declare namespace CommandConsole {
    var DEFAULT_TEXT_SCALE: number;
    var LINE_HEIGHT: number;
    var SYSTEM_ACCENT: number;
    var FLAG_SIZE: number;
    var FLAG_GAP: number;
    var MIN_TEXT_SIZE: number;
    var MAX_TEXT_SIZE: number;
    var INPUT: string;
    var SHOW: string;
    var HIDE: string;
}
declare function DevLog(): void;
declare var orderedcontainer: {};
declare function OrderedContainer(): void;
declare namespace OrderedContainer {
    var _80: {};
    export { _80 as Storage };
    export var prototype: {
        add: (a: any, b?: any) => any;
        remove: (a: any) => void;
        removeIndex: (a: any) => void;
        getLast: () => any;
        getIndex: (a: any) => any;
        getIdByIndex: (a: any) => any;
        moveToIndex: (a: any, b?: any) => void;
        getIndexById: (a: any) => number;
        swapByIndex: (a: any, b?: any) => void;
        getById: (a: any) => any;
        setById: (a: any, b?: any) => void;
        getSize: () => any;
        iterate: (a: any) => void;
        clear: () => void;
        sortMethod: (a: any) => void;
        sortMethodMultiple: () => void;
        _compareMethodMultiple: (a: any, b?: any) => -1 | 0 | 1;
        sortMember: (a: any) => void;
        sortMemberMultiple: () => void;
        _compareMemberMultiple: (a: any, b?: any) => -1 | 0 | 1;
    };
}
declare class Interpreter extends PIXI.EventEmitter {
    _target: any;
    _commands: {};
    _default: any;
    _validate: (b: any) => boolean;
    _process: (b: any) => void;
    _dispatchDefault: (b: any) => void;
    constructor(a: any);
    parse(a: any): void;
    addCommand /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    removeCommand(a: any): void;
    setDefaultCommand(a: any): void;
}
declare namespace Interpreter {
    var INVALID_COMMAND: string;
}
declare var stats: {};
declare class Stats extends PIXI.Container {
    textures: any[];
    indicator: PIXI.Sprite;
    ping: number | null;
    details: PIXI.Text;
    frameSampleStart: any;
    frameSampleCount: number | undefined;
    constructor();
    setPing(a: any): void;
    setDetailsVisible(a: any): void;
    recordFrame(a: any): void;
}
declare var errorreporter: {};
declare class ErrorReporter {
    static install(a: any, b?: any): void;
    static report /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    static createPayload /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): {
        message: any;
        name: any;
        stack: any;
        source: any;
        line: number | null;
        column: number | null;
        version: string;
        page: string;
        userAgent: string;
        context: any;
    } | null;
    static serialize(a: any): string;
    static truncateStack /** @param {any} a @param {any} [b] */(a: any, b?: any): string;
    static escapedLength(a: any): number;
    static byteLength(a: any): number;
    static isExtensionSource(a: any): boolean;
    static send(a: any): void;
}
declare namespace ErrorReporter {
    var PATH: string;
    var MAX_BODY: number;
    var HEADROOM: number;
    var TRUNCATED: string;
    var MAX_MESSAGE: number;
    var installed: boolean;
    var reported: boolean;
    var getContext: any;
}
declare var matchbody: {};
declare class MatchBody {
    m_world: any;
    m_type: any;
    m_userData: any;
    m_fixtureList: any;
    nativeState: any;
    m_prev: any;
    m_next: any;
    m_jointList: any;
    m_contactList: any;
    m_fixtureCount: number;
    m_fixturesDirty: boolean;
    contactRevision: number;
    m_xf: PhysicsTransform;
    m_sweep: {
        localCenter: PhysicsVector;
        c: PhysicsVector;
        c0: PhysicsVector;
        a: any;
        a0: any;
    };
    m_linearVelocity: PhysicsVector;
    m_angularVelocity: any;
    m_force: PhysicsVector;
    m_torque: number;
    m_gravityScale: any;
    m_linearDamping: any;
    m_angularDamping: any;
    m_isAwake: boolean;
    active: boolean;
    bullet: boolean;
    fixedRotation: boolean;
    allowSleep: boolean;
    massDirty: boolean;
    mass: number;
    inverseMass: number;
    inverseInertia: number;
    _ballChargeFixture: any;
    _grappleDamping: any;
    _ballChargeActive: any;
    _ballChargeContacts: any;
    _thermalExtinguished: any;
    _arrowPin: any;
    _gs: any;
    _ld: any;
    _ad: any;
    _walkPosePreviousR: any;
    _walkPoseSnapped: any;
    _pronePoseSnapped: any;
    _crouchAngle: any;
    _walkPosePreviousX: any;
    _walkPosePreviousY: any;
    _rollSupportX: any;
    _rollSupportY: any;
    _proneSlope: any;
    _crouchAmount: any;
    _groundFollowDetached: any;
    _groundFollowImpulseRevision: any;
    _groundFollowTerrain: any;
    _groundFollowPointX: any;
    _groundFollowPointY: any;
    m_impulseStep: any;
    _groundFollowX: any;
    _groundFollowY: any;
    _ownerCollisionBounced: any;
    _forceQueued: any;
    m_impulseRevision: any;
    _proneSupport: any;
    _actorCollisionGroup: any;
    _throwOwnerGroup: any;
    _liveDamageVisual: any;
    _player: any;
    _playerBaseLinearDamping: any;
    deferred: any;
    contact: any;
    _parent: any;
    _ragdollPart: any;
    _local: any;
    constructor(a: any, b?: any, c?: any, d?: any);
    declareLateFields(): void;
    GetType(): any;
    GetUserData(): any;
    SetUserData(a: any): void;
    GetNext(): any;
    GetContactList(): any;
    GetFixtureList(): any;
    GetJointList(): any;
    GetPosition(): PhysicsVector;
    GetAngle(): any;
    GetTransform(): PhysicsTransform;
    GetLinearVelocity(): PhysicsVector;
    SetLinearVelocity(a: any): void;
    GetAngularVelocity(): any;
    SetAngularVelocity(a?: number): void;
    GetLinearDamping(): any;
    SetLinearDamping(a: any): void;
    GetAngularDamping(): any;
    SetAngularDamping(a: any): void;
    GetGravityScale(): any;
    SetGravityScale(a: any): void;
    IsBullet(): boolean;
    SetBullet(a: any): void;
    IsFixedRotation(): boolean;
    SetFixedRotation(a: any): void;
    IsSleepingAllowed(): boolean;
    SetSleepingAllowed(a: any): void;
    IsAwake(): boolean;
    SetAwake(a: any): void;
    IsActive(): boolean;
    SetActive(a: any): void;
    ShouldCollide(a: any): boolean;
    CreateFixture(a: any): any;
    addShape(a: any, b: any, c?: any): any;
    fixtureChanged(a: any): void;
    removeContacts(a: any): void;
    DestroyFixture(a: any): void;
    readMass /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    GetMass(): number;
    get m_invMass(): number;
    get m_invI(): number;
    GetWorldCenter(): PhysicsVector;
    GetWorldPoint(a: any): null;
    GetWorldVector(a: any): PhysicsVector;
    GetWorldPoint_Out /** @param {any} a @param {any} [b] */(a: any, b?: any): null;
    GetLocalPoint(a: any): PhysicsVector;
    SetPosition /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    SetAngle /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    SetPositionAndAngle(a: any, b: any, c?: boolean, d?: number, e?: number): void;
    SynchronizeFixtures(): void;
    ClearForces(): void;
    ApplyForce /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    ApplyTorque(a: any): void;
    ApplyImpulse /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
}
declare class MatchFixture {
    m_body: any;
    m_userData: any;
    m_filter: {
        categoryBits: any;
        maskBits: any;
        groupIndex: null;
    };
    geometry: any;
    m_shape: MatchShape;
    m_aabb: PhysicsBounds;
    m_density: any;
    m_friction: any;
    m_restitution: any;
    m_isSensor: boolean;
    m_proxy: any;
    nativeShape: any;
    m_next: any;
    minRestitution: boolean;
    constructor(a: any, b?: any, c?: any, d?: any);
    GetType(): number;
    GetBody(): any;
    GetUserData(): any;
    SetUserData(a: any): void;
    GetShape(): MatchShape;
    GetAABB(): PhysicsBounds;
    GetNext(): any;
    GetDensity(): any;
    GetFriction(): any;
    SetFriction(a: any): void;
    GetRestitution(): any;
    SetRestitution(a: any): void;
    IsSensor(): boolean;
    SetSensor(a: any): void;
    GetFilterData(): {
        categoryBits: any;
        maskBits: any;
        groupIndex: null;
    };
    SetFilterData(a: any): void;
    SyncFilterData(): void;
    TestPoint(a: any): any;
    createProxy(): void;
    syncBounds(a: any): void;
    DestroyProxy(): void;
    Destroy(): void;
}
declare var matchbroadphase: {};
declare class MatchBroadPhase {
    solver: any;
    categories: number;
    m_proxyCount: number;
    nextId: number;
    categoryCounts: Uint32Array<ArrayBuffer>;
    dynamic: Set<any>;
    changed: Set<any>;
    refresh: boolean;
    batch: any[];
    candidates: any[];
    queued: any[];
    batchEnds: any[];
    hits: any[];
    collect: (b: any) => boolean;
    visit: (b: any) => boolean;
    manager: any;
    current: any;
    constructor(a: any);
    CreateProxy /** @param {any} a @param {any} [b] */(a: any, b?: any): {
        fixture: null;
        category: number;
        id: number;
        aabb: any;
    };
    DestroyProxy(a: any): void;
    setCategory /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    UpdateProxyFilter(a: any): void;
    MoveProxy2 /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    TestOverlap /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    GetProxyCount(): number;
    UpdatePairs(a: any): void;
    queryBatch(): void;
    visitQueued(): void;
    destroy(): void;
}
declare namespace MatchBroadPhase {
    var PADDING: number;
}
declare var matchcontacts: {};
declare class MatchContacts {
    solver: any;
    world: any;
    m_broadPhase: any;
    free: any;
    m_contactFilter: any;
    m_contactListener: any;
    constructor(a: any);
    FindNewContacts(): void;
    static ownerImmune /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    allows /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    find /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    AddPair /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    Destroy(a: any, b?: boolean): void;
    static resting /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    Collide(): void;
    update /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    impact /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
}
declare class MatchContactEdge {
    contact: any;
    prev: any;
    next: any;
    other: any;
    constructor(a: any);
    link /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    unlink(a: any): void;
}
declare class MatchContact {
    m_nodeA: MatchContactEdge;
    m_nodeB: MatchContactEdge;
    m_prev: any;
    m_next: any;
    m_manifold: {
        m_type: number;
        m_pointCount: number;
        m_localPoint: PhysicsVector;
        m_localPlaneNormal: PhysicsVector;
        m_points: {
            m_localPoint: PhysicsVector;
            m_id: {
                key: number;
            };
        }[];
    };
    m_oldManifold: {
        m_type: number;
        m_pointCount: number;
        m_localPoint: PhysicsVector;
        m_localPlaneNormal: PhysicsVector;
        m_points: {
            m_localPoint: PhysicsVector;
            m_id: {
                key: number;
            };
        }[];
    };
    batchRevisionA: number;
    batchRevisionB: number;
    sensorRevisionB: number;
    sensorTouching: boolean;
    m_isEnabled: any;
    m_isSensor: any;
    revisionA: number | undefined;
    sensorRevisionA: any;
    constructor();
    GetFixtureA(): any;
    GetFixtureB(): any;
    GetNext(): any;
    IsTouching(): any;
    IsEnabled(): any;
    SetEnabled(a: any): void;
    IsSensor(): any;
    SetSensor(a: any): void;
    sensorOverlap(): boolean;
    GetManifold(): {
        m_type: number;
        m_pointCount: number;
        m_localPoint: PhysicsVector;
        m_localPlaneNormal: PhysicsVector;
        m_points: {
            m_localPoint: PhysicsVector;
            m_id: {
                key: number;
            };
        }[];
    };
    GetWorldManifold(a: any): void;
}
declare var matchsolver: {};
declare class MatchSolver {
    source: any;
    worker: any;
    sweep: any;
    b: any;
    broadPhase: MatchBroadPhase;
    fluidCategories: number;
    staticCategories: number;
    contacts: MatchContacts;
    pending: Set<any>;
    moved: Set<any>;
    moving: Set<any>;
    jointsDirty: boolean;
    native: PhysicsWorld | null;
    hitPosition: {
        x: number;
        y: number;
    };
    checkShot: (d: any) => false | undefined;
    shotNearby: boolean;
    gx: any;
    gy: any;
    manifolds: MatchManifold | null | undefined;
    constructor(a: any, b?: any, c?: any);
    usableTriangle(a: any): boolean;
    overlaps /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    changed(a: any): void;
    deferBody /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    poseChanged(a: any): void;
    syncQueries(): void;
    testPoint /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    volumeQuery(a: any, b?: number): any;
    rayCast /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    queryPoint(a: any, b: any, c?: number): void;
    queryAABB /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    removeJoint(a: any): void;
    remove(a: any): void;
    create(a: any): void;
    syncJoint(a: any): void;
    syncPose(a: any): void;
    write /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    read /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    preSolve /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    preContinuous /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    impact /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): void;
    prepareBodies(): void;
    prepare(): void;
    step(a: any): void;
    destroy(): void;
}
declare var matchworld: {};
declare class MatchWorld {
    batchMotors: boolean;
    gravity: any;
    m_bodyList: any;
    lastBody: any;
    m_jointList: any;
    m_contactList: any;
    m_stepRevision: number;
    m_bodyCount: number;
    m_jointCount: number;
    m_contactCount: number;
    locked: boolean;
    matchSolver: MatchSolver;
    m_contactManager: MatchContacts;
    destructionListener: any;
    queryBounds: PhysicsBounds | undefined;
    constructor(a: any, b: any, c: any, d?: boolean);
    static worldPoints(): {
        m_normal: PhysicsVector;
        m_points: PhysicsVector[];
    };
    SetContactListener(a: any): void;
    SetContactFilter(a: any): void;
    SetDestructionListener(a: any): void;
    SetGravity(a: any): void;
    GetGravity(): any;
    GetBodyList(): any;
    GetJointList(): any;
    GetContactList(): any;
    GetBodyCount(): number;
    GetJointCount(): number;
    GetContactCount(): number;
    GetProxyCount(): number;
    IsLocked(): boolean;
    createGameBody(a: any, b: any, c?: boolean): any;
    addShape /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): any;
    configureActor /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    setAngularVelocity /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    destroyBody(a: any): void;
    CreateBody(a: any): any;
    createBody /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    DestroyBody(a: any): void;
    createLocalJoint(a: any, b: any, c: any, d: any, e: any, f?: {}): any;
    linkJoint /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    unlinkJoint /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    DestroyJoint(a: any): void;
    Step(a: any): void;
    ClearForces(): void;
    RayCast /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    QueryPoint /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    QueryAABB /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
    QueryShape /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): void;
}
declare var shapesweep: {};
declare class ShapeSweep {
    physics: any;
    input: any;
    movingProxy: any;
    fixedProxy: any;
    point: any;
    motion: {
        start: any;
        end: any;
        q1: any;
        q2: any;
    };
    fixed: {
        start: any;
        end: any;
        q1: any;
        q2: any;
    };
    distance: any;
    proxyA: any;
    proxyB: any;
    pointsA: Float64Array<ArrayBuffer>;
    pointsB: Float64Array<ArrayBuffer>;
    relativePosition: any;
    relativeRotation: any;
    row: any;
    rowView: Float64Array<any> | undefined;
    path: any;
    parts: number | undefined;
    constructor(a: any);
    distanceRow(): Float64Array<any> | undefined;
    static writePoints /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): any;
    testPoint /** @param {any} a @param {any} [b] */(a: any, b?: any): any;
    setProxy(a: any, b: any, c?: any): boolean;
    prepare /** @param {any} a @param {any} [b] */(a: any, b?: any): boolean;
    setInterval /** @param {any} a @param {any} [b] */(a: any, b?: any): void;
    overlaps /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] */(a: any, b?: any, c?: any, d?: any): boolean | undefined;
    static nearEdge /** @param {any} a @param {any} [b] @param {any} [c] @param {any} [d] @param {any} [e] */(a: any, b?: any, c?: any, d?: any, e?: any): boolean;
    test /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    cast /** @param {any} a @param {any} [b] @param {any} [c] */(a: any, b?: any, c?: any): boolean;
    destroy(): void;
}
declare namespace ShapeSweep {
    var DISTANCE_ROW: number;
}
declare let app: any;
declare var customevent: {};
/** @param {any} a @param {any} [b] */ declare function AppEvent(a: any, b?: any): void;
declare var timer: {};
/** @param {any} a @param {any} [b] */ declare function Timer(a: any, b?: any): void;
declare var uidpool: {};
/** @param {any} a @param {any} [b] */ declare function UIDpool(a: any, b?: any): void;
declare namespace UIDpool {
    var CHARSET: string[];
}
export { AK47, AK47Ammo, AK47AmmoSprite, AK47Bullet, AK47BulletSprite, AK47Sprite, APIClient, AccountMenuStyle, AccountTab, AchievementAPI, AchievementBadge, AchievementCelebration, AchievementNotice, AchievementsTab, ActionTable, ActorHitboxes, ActorShapes, Agent, AgentMap, AmmoBar, Analytics, AnalyticsConsent, AnalyticsPanels, AnalyticsTracker, AnchorBase, Animation, Animations, Annihilator, AnnihilatorAmmo, AnnihilatorAmmoSprite, AnnihilatorMissile, AnnihilatorMissileSprite, AnnihilatorRocketSprite, AnnihilatorSprite, App, AppEvent, ArmLeftLowerSprite, ArmLeftUpperSprite, ArmRightLowerSprite, ArmRightUpperSprite, Arrow, ArrowSprite, AssetLoader, AudioEffects, AudioFiles, AudioManager, AudioPackCompressedURL, AudioPackURL, Background, BalaclavaHeadFit, BallCharge, BallSprite, BanNotice, BandanaRope, Barrett, BarrettAmmo, BarrettAmmoSprite, BarrettBullet, BarrettBulletSprite, BarrettSprite, Base62Charset, Base62Decode, Base62Encode, BaseSprite, BlackCape, BlueCape, BodyFactory, BodyType, Boomerang, BoomerangGun, BoomerangGunSprite, BoomerangSprite, Bouncyball, Bow, BowSprite, Box2DDebugDraw, BulletTrailRope, BulletTrails, BurnFlameBatch, BurnFlameRope, BurningEyes, BurningFire, BurningLimb, Button, CONTENT_STATES, CTFLeaderboardRow, CTFRowLabel, CachedTextSprite, Camera, CamoCape, CamoCapeDesert, CamoCapeJungle, CamoCapeSnow, CamoCapeWinter, CanDisplayFaceGear, Canvas, CanvasEvent, CapeAzure, CapeBlack, Carbine, CarbineBullet, CarbineBulletSprite, CarbineSprite, CatalogPanel, CatalogSurface, Chainsaw, ChainsawAmmo, ChainsawAmmoSprite, ChainsawSprite, ChatAnimation, ChatComposer, ChatConnectionBanner, ChatDialog, ChatEndAnimation, ChatMessageList, ChatPanel, ChatSafety, ChatWindow, Checkbox, CircleSprite, Clamp, ClanBrowserMenu, ClanChatPanel, ClanCrest, ClanMemberList, ClanMemberRow, ClanMenu, ClanPanel, ClanPhotoPanel, ClanScrollList, ClanService, ClanTab, ClanTableRow, ClanUI, Client, ClientPerformanceTracker, ClusterGrenadeIcon, ClusterNade, ClusterNadeBox, ClusterNadeBoxSprite, ClusterNadeFragment, ClusterNadeFragmentSprite, ClusterNadeSprite, ColorPicker, CommandConsole, ContentActionButton, ContentGearPreview, ContentMenu, ControlSurface, ControlsTab, CreationModePicker, CrouchLeftAnimation, CrouchMoveLeftAnimation, CrouchMoveRightAnimation, CrouchRightAnimation, CustomFace, Customization, CustomizationCatalog, CustomizationMenu, CustomizationSuccessFX, DBRowLabel, DMLeaderboardRow, DMRowLabel, DamageVignette, DamageVolumeIndex, Deagle, DeagleGesture, DeagleSprite, DefaultLegAnchors, DesertEagle, DesertEagleAmmo, DesertEagleAmmoSprite, DesertEagleBullet, DesertEagleBulletSprite, DesertEagleSprite, DevLog, Dragunov, DragunovBullet, DragunovSprite, DropDisplayTableRow, DropSelectionListTableRow, Dropdown, EditorSession, EditorsPanel, EmojiPicker, Energy, EnergyChaos, EnergyDragon, EnergyJetFeet, EnergyJetFeet2, EnergyJetFeet3, EnergyJetFeetRope, EnergyJetpack, EnergyShell, EnergyVacuum, EnergyZombieJet, EntityCategory, ErrorReporter, EscapeMenu, EscapeMenuButton, EventDispatcher, ExplosionEffects, ExplosionRayCallback, Extra, FaceBlueFireEyes, FaceFireEyes, FaceGreenFireEyes, FaceOrangeFireEyes, FacePinkFireEyes, FaceRedFireEyes, FaceYellowFireEyes, FallLeftAnimation, FallRightAnimation, FastDebugLineRenderer, FastRope, Feature, FeedbackPanel, FindWeaponCustomization, FinishGrid, FinishTile, FireworkEffects, FireworksElbowFrames, FireworksLeftAnimation, FireworksRightAnimation, FireworksShoulderFrames, FistSprite, FitBalaclava, FitHeadwear, FitOGBodyPart, FitShades, Flag, FlagAlert, FlagAlertRow, FlagSprite, FlakShell, FlakShellSprite, FlakShrapnel, FlakShrapnelSprite, Flakstorm, FlakstormSprite, FlameEffects, FlameThrower, FlameThrowerAmmo, FlameThrowerAmmoSprite, FlameThrowerLiquid, FlameThrowerLiquidSprite, FlameThrowerSprite, FontStyle, FraglineAnalyticsConfig, FriendRow, FriendsPanel, FxTextures, GAME_MODES, GEAR_TYPES, Game, GameAttribute, GameBodyBuilder, GameCommands, GameLobbyChatPanel, GameLobbyClient, GameMenu, GameObject, GameShape, GameStatus, GameoverDisplay, GearMenuSurface, GearPublishPanel, GetFaceTextureId, GetFlippedRagdollTextureId, GetHeadTextureId, GetLegAnchor, GetRagdollTexture, GetRagdollTextureId, GetZombieHeadTextureId, GetZombieTexture, Ghost, GhostBotDebris1, GhostBotDebris2, GhostBotDebris3, GhostBotDebrisSprite1, GhostBotDebrisSprite2, GhostBotDebrisSprite3, GhostLaser, GhostLaserSprite, GhostSprite, Gold, GoldCount, GoldSprite, GoldWindow, GoreRibbon, Gradient, GraphicsTab, GrappleController, GrappleGun, GrappleGunSprite, GrappleRope, GrappleRopeView, GreenCape, GuestMenu, GuestMenuButton, GuestProfileMenu, HandGrenadeIcon, HeadCompatibility, HeadEffect, HeadRaise, HeadSprite, HeadwearHeadFit, HealthBar, HealthBox, HealthBoxSprite, HighscoreMenu, HoldGunLeftAnimation, HoldGunRightAnimation, Hud, HudEvent, HudNotices, IOItem, IOScrollbar, ImgButton, IncompleteAccountTab, InitializeAudioEffects, InputDevice, InputField, InputState, Interpreter, Intersect, Intersect3, InvitationRow, ItemList, ItemMap, ItemOverview, ItemPicker, JetBar, JetFeetFlameRope, JetLeftAnimation, JetRightAnimation, JumpLeft2Animation, JumpLeftAnimation, JumpRight2Animation, JumpRightAnimation, KeyInput, KillFeed, Label, LabelContainer, LaserGun, LaserGunAmmo, LaserGunAmmoSprite, LaserGunBullet, LaserGunBulletSprite, LaserGunSprite, LauncherNade, LauncherNadeSprite, Layer, Leaderboard, Leaderboard1V1, LeaderboardCTF, LeaderboardDB, LeaderboardDBRow, LeaderboardDM, LeaderboardRow, LeaderboardTDM, LeaderboardTDMRow, LeaderboardTR, LegLeftLowerSprite, LegLeftUpperSprite, LegRightLowerSprite, LegRightUpperSprite, LevelBar, LightningBeamShader, LineGunPrefab, LineGunSprite, LineSprite, LinkGun, LinkGunAmmo, LinkGunAmmoSprite, LinkGunSprite, LinkGunWater, LoadingMenu, LobbyActionButton, LobbyChatPanel, LobbyConfigPanel, LobbyIcons, LobbyInvitationBanner, LobbyInvitePanel, LobbyOverlayPanel, LobbyPlayerList, LobbyTextButton, LocalMovementPrediction, LoginActionButton, LoginMenu, LogoutMenu, M60, M60Bullet, M60BulletSprite, M60Sprite, MAC10, MAC10Ammo, MAC10AmmoSprite, MAC10Bullet, MAC10BulletSprite, MAC10Sprite, MAP_TYPES, MAX_SIMULTANEOUS_SOUND_INSTANCES, MAX_SIMULTANEOUS_WEAPON_SOUND_INSTANCES, MagazineWeaponSprite, MagicLeftAnimation, MagicRightAnimation, Manager, MapContentPanel, MapDisplayTableRow, MapMenuSurface, MapPublishPanel, MapSelectionListTableRow, MaskBits, MatchBody, MatchBroadPhase, MatchContact, MatchContactEdge, MatchContacts, MatchFixture, MatchManifold, MatchShape, MatchSolver, MatchWorld, MedalsTab, MemberBrowserMenu, MemberDropdown, MemberDropdownActionRow, MemberMenu, MemberMenuButton, Menu, MenuActionButton, MenuBackground, MenuHighlights, MenuPanelViewport, Minigun, MinigunAmmo, MinigunAmmoSprite, MinigunBullet, MinigunBulletSprite, MinigunSprite, Minimap, MinimizedWeaponMenu, MixPaintColor, MobileTab, ModelEvent, Nade, NadeBox, NadeBoxSprite, NadeLauncher, NadeLauncherAmmo, NadeLauncherAmmoSprite, NadeLauncherSprite, NadeSprite, NavigationMenu, NearLegBootAnchorDrop, NetworkBinaryReader, NetworkTransform, NetworkUpdateBuffer, NewsItem, NewsMenu, NewsScrollbar, NinjaBalaclavaHeadFit, NinjaTacticalHeadFit, NoticeCard, OGShadesHeadFit, OneVOneLeaderboardRow, OneVOneRowLabel, OrangeCape, OrderedContainer, OverviewTab, PC, PE, PP, PVPClient, PVPMenu, PVPResultMenu, PVPRulesPanel, PaintBalloon, PaintBalloonIcon, PaintBalloonSprite, PaintBeamSprite, PaintEffects, PaintLine, PaintLineLayer, PaintLineSprite, PaintShotScale, PaintSplashRope, PaintTeamColor, PaintTextures, Paintball, PaintballGunPrefab, PaintballGunSprite, PaintballSprite, Parallax, ParticleContainer, ParticleEffects, ParticleEmitter, PartnerMenu, PhysicsBatch, PhysicsBounds, PhysicsContacts, PhysicsImpacts, PhysicsJoint, PhysicsMath, PhysicsMessage, PhysicsQuery, PhysicsReplay, PhysicsRig, PhysicsRigBody, PhysicsRotation, PhysicsTerrain, PhysicsTransform, PhysicsVector, PhysicsWorker, PhysicsWorld, PinkCape, Player, PlayerDropdown, PlayerDropdownActionRow, PlayerEvent, PlayerHeadFits, PlayerRow, PredictionController, Prefab, PrefabClasses, PrefabList, Prefabs, ProfileActionButton, ProfileChannelCard, ProfileChannels, ProfileDuels, ProfileMenu, ProfileScrollList, ProfileSpinner, ProfileStanding, ProfileStatGrid, ProfileWeapons, ProjectilePhysics, ProjectileTrailRope, ProneEndAnimation, ProneLeftAnimation, ProneMoveLeftAnimation, ProneMoveRightAnimation, ProneRightAnimation, ProneScopeGunLeftAnimation, ProneScopeGunRightAnimation, Protocol, PulseGun, PulseGunAmmo, PulseGunAmmoSprite, PulseGunBullet, PulseGunBulletSprite, PulseGunSprite, PunchLeftAnimation, PunchRightAnimation, PurchasePanel, QuadMesh, REPLAY_ARRAY, REPLAY_DECIMAL, REPLAY_FALSE, REPLAY_FLOAT, REPLAY_ID, REPLAY_ID_CHARS, REPLAY_INITIAL_WEIGHT, REPLAY_INPUTS, REPLAY_INT, REPLAY_LEARNING_RATE, REPLAY_NULL, REPLAY_OBJECT, REPLAY_STRING, REPLAY_TABLE_BITS, REPLAY_TRUE, REPLAY_UNDEFINED, REPLAY_VELOCITY, REPLAY_WEIGHT_SETS, RLRocket, RLRocketSprite, RPG, RPGAmmo, RPGAmmoSprite, RPGRocket, RPGRocketSprite, RPGSprite, RandomBrightColor, RankingMenu, RankingRow, RawHowl, RayParticle, RaycastBulletCallback, RaycastBulletCollectCallback, RaycastCallback, RectangleSprite, RedCape, RedCapeCenturion, RegisterMenu, Registry, ReloadLeftAnimation, ReloadRightAnimation, RemoteHitTimeline, RemoteSnapshotClock, RenameMenu, RenderStats, RendererFactory, ReplayBar, ReplayBitCoder, ReplayCodec, ReplayFile, ReplayNode, ReplaySession, RewardCard, RewardGoldFX, RewardsMenu, Rifle, RifleAmmo, RifleAmmoSprite, RifleBullet, RifleBulletSprite, RifleSprite, RocketEffects, RocketLauncher, RocketLauncherSprite, RollLeftAnimation, RollRightAnimation, RowLabel, SMGAmmo, SMGAmmoSprite, SUBMITTED_NOTICE, SaluteLeftAnimation, SaluteRightAnimation, SapphirePackageCard, SapphirePanel, SawedOff, SawedOffPellet, SawedOffPelletSprite, SawedOffSprite, ScopeGunLeftAnimation, ScopeGunRightAnimation, SelectionListScrollbar, SelectionListTableRow, ServerCreationMenu, ServerCustomizationMenu, ServerDetailMenu, ServerListChip, ServerListMenu, ServerListPasswordPrompt, ServerListRow, ServerService, ServiceBase, SessionOverlay, SettingChoice, SettingRow, SettingSlider, SettingToggle, SettingsCard, SettingsPage, SettingsPanel, SettingsTab, ShapeCircle, ShapeCompound, ShapeOptions, ShapePlayer, ShapeRectangle, ShapeSweep, ShapeZombie, ShockRifle, ShockRifleAmmo, ShockRifleAmmoSprite, ShockRifleBullet, ShockRifleBulletSprite, ShockRifleSprite, ShockRifleTailRope, ShockwaveFilter, ShootBowLeftAnimation, ShootBowRightAnimation, ShopPriceTag, ShopUI, ShortAngle, Shotgun, ShotgunAmmo, ShotgunAmmoSprite, ShotgunPellet, ShotgunPelletSprite, ShotgunSprite, ShurikenBlade, ShurikenBladeSprite, ShurikenBox, ShurikenBoxSprite, ShurikenIcon, ShutdownNotice, Slider, SludgeFlow, SludgeGlob, SludgeGlobSprite, SludgePuddle, SludgePuddleSprite, Sludger, SludgerSprite, SmoothGraphics, SnowballBox, SnowballBoxSprite, SnowballIcon, SnowballProjectile, SnowballProjectileSprite, SocialBadge, SocialButton, SocialChat, SocialChatConnection, SocialHeader, SocialIconButton, SocialMemberList, SocialMemberRow, SocialMenu, SocialMenuToggleButton, SocialPopup, SocialPopupRow, SocialRow, SocialSearchField, SocialTab, SocialTabBar, SocialToast, SocialUI, SoundTab, Species, SpiderSprite, SpiderWebSprites, SplitCape, SplitCape2, SplitCape3, SplitCape4, SplitCape5, SpriteFactory, SpriteMap, StandAnimation, StateChange, StaticMapCache, Stats, SubmachineGun, SubmachineGunBullet, SubmachineGunBulletSprite, SubmachineGunSprite, SwitchLeftAnimation, SwitchRightAnimation, TDMRowLabel, TRLeaderboardRow, TRRowLabel, Team, TeamScore, TeamTrail, TerrainMovement, TextCache, ThirdEye, ThrowCharge, ThrowLeftAnimation, ThrowNadeLeftAnimation, ThrowNadeRightAnimation, ThrowRightAnimation, Thumbnail, Timer, TinyShrapnel, TinyShrapnelSprite, ToPrecision, TorsoLowerSprite, TorsoUpperSprite, TossLeftAnimation, TossRightAnimation, TouchControls, TouchEditor, TouchGauge, TouchIcons, TouchLayout, TouchLayoutCard, TouchSpectator, TouchStick, TournamentAPI, TournamentMedals, TournamentMenu, TrailSprite, Trainer, Typography, UIDpool, UITheme, UPResetMenu, User, UserInput, UserMenu, UserService, Uzi, UziBullet, UziBulletSprite, UziSprite, VictoryPodium, Visualizer, WalkLeftAnimation, WalkRightAnimation, WaveLeftAnimation, WaveRightAnimation, WeaponBashLeftAnimation, WeaponBashRightAnimation, WeaponButton, WeaponContainer, WeaponContentPanel, WeaponDisplayTableRow, WeaponListItem, WeaponMenu, WeaponMenuPreview, WeaponPrediction, WeaponPredictionController, WeaponSelectionListTableRow, WeaponSwitchPrediction, WinterLights, WinterSnowfall, WinterTheme, X75, X75Ammo, X75AmmoSprite, X75Nade, X75NadeSprite, X75Sprite, XPProgression, YellowCape, Zombie, ZombieArmLeftLowerSprite, ZombieArmLeftUpperSprite, ZombieArmRightLowerSprite, ZombieArmRightUpperSprite, ZombieHeadSprite, ZombieLegLeftLowerSprite, ZombieLegLeftUpperSprite, ZombieLegRightLowerSprite, ZombieLegRightUpperSprite, ZombieTorsoLowerSprite, ZombieTorsoUpperSprite, accountmenustyle, accounttab, achievementapi, achievementbadge, achievementnotice, achievementstab, actiontable, actorhitboxes, actorshapes, agent, analytics, analyticsconfig, analyticsconsent, analyticstracker, animations, annihilatorLethalRadius, annihilatorsprite, apiConfig, apiDomain, apiLocal, apiclient, app, arrowsInv, assetloader, audiofiles, audiofx, audiopack, azertyMap, b2AABB, b2Vec2, background, ballcharge, bandanarope, bannotice, basesprite, blackcape, bluecape, bodyfactory, box2ddebugdraw, bullettrailrope, bullettrails, burnflamerope, burningeyes, burningfire, burninglimb, button, camocape, camocape_desert, camocape_jungle, camocape_snow, camocape_winter, canvas, canvasevent, cape_azure, cape_black, catalogpanel, characterMap, characterMapCTRL, characterMapShift, chatpanel, chatsafety, checkbox, clanbrowsermenu, clanmenu, clanpanel, clanphotopanel, clanservice, clantab, clanui, client, clientperformancetracker, clustergrenadeicon, colorpicker, commandconsole, contentState, contentmenu, controlstab, controlsurface, createCappedHowl, createWeaponHowl, ctf_leaderboard, curve$jscomp$3, customevent, customface, customizationcatalog, customizationmenu, customizationsuccessfx, damagevignette, damagevolumeindex, db_leaderboard, deaglegesture, dm_leaderboard, dp, dropdown, editorsession, editorspanel, energy, energychaos, energydragon, energyjetfeet, energyjetfeet2, energyjetfeet3, energyjetfeetrope, energyjetpack, energyshell, energyvacuum, energyzombiejet, entitycategory, errorreporter, escapemenu, eventdispatcher, explosioneffects, extra, facebluefireeyes, facefireeyes, facegreenfireeyes, faceorangefireeyes, facepinkfireeyes, faceredfireeyes, faceyellowfireeyes, fastAtan2, fastSplice, fastdebuglinerenderer, fastrope, feature, feedbackpanel, fireworkeffects, flag, flagalert, flameeffects, fontstyle, from$jscomp$9, fxtextures, game, gameattribute, gamebodybuilder, gamelobby, gamemenu, gamemodes, gameobject, gameshape, gearData, gearKey, gearPrefix, getDir, getDomain, ghost, goldcount, goreribbon, gradient, graphicstab, grapplecontroller, grapplegunsprite, grapplerope, grappleropeview, greencape, guestmenu, guestprofilemenu, handgrenadeicon, headeffect, highscoremenu, hudnotices, imgbutton, incompleteaccounttab, inputdevice, inputfield, inputstate, itemlist, itemoverview, itempicker, keyinput, killfeed, label, labelcontainer, layer, leaderboard, levelbar, lightningbeamshader, linkgunwater, loadingmenu, lobbyactionbutton, lobbychat, lobbyicons, lobbypanels, loginmenu, logoutmenu, mag, magazineweaponsprite, manager, mapType, mapcontentpanel, mappublishpanel, matchbody, matchbroadphase, matchcontacts, matchmanifold, matchshape, matchsolver, matchworld, medalstab, memberbrowsermenu, membermenu, menu, menubackground, menuhighlights, menupanelviewport, mobiletab, modelevent, navigationmenu, newsmenu, norm, numberWithPeriods, onevone_leaderboard, orangecape, orderedcontainer, overviewtab, paintballprefabs, paintballsprites, painteffects, paintlinelayer, parallax, parsedUrl, particlecontainer, particleeffects, partnermenu, perp, physicsconstants, physicscontacts, physicsimpacts, physicsjoint, physicsmath, physicsmessage, physicsquery, physicsreplay, physicsrig, physicsterrain, physicsworker, physicsworld, pinkcape, player, playerdropdown, playerevent, polyArea, polyAreaTri, polyBounds, polyCenter, polyCenterArr, polyRotateCopy, predictioncontroller, prefablist, profileactionbutton, profilechannels, profileduels, profilemenu, profilescrolllist, profilestanding, profilestatgrid, profileweapons, project, projectilephysics, projectiletrailrope, protocol, purchasepanel, pvpclient, pvpmenu, pvpresultmenu, quadmesh, rankingmenu, rayparticle, rdScale, rdZombieScale, redcape, redcapecenturion, reducedLowerArmTextureScale, registermenu, registry, remotehittimeline, renamemenu, rendererfactory, renderstats, replaybar, replaycodec, replayfile, replaysession, rewardgoldfx, rewardsmenu, rocketeffects, sapphirepanel, sawedoffsprite, servercreationmenu, servercustomizationmenu, serverdetailmenu, serverlistmenu, serverservice, servicebase, sessionoverlay, setCookie, settingsform, settingspanel, settingstab, shapecircle, shapecompound, shapeoptions, shapeplayer, shaperectangle, shapesweep, shapezombie, shockrifletailrope, shockwavefilter, shopui, shurikenicon, shutdownnotice, slider, sludgeflow, smoothgraphics, snowballicon, socialchat, socialmenu, socialui, socialwindows, soundtab, species, spidersprite, spiderwebsprites, splitcape, splitcape2, splitcape3, splitcape4, splitcape5, statechange, staticmapcache, stats, tdm_leaderboard, team, teamscore, teamtrail, terrainmovement, textcache, thirdeye, throwcharge, thumbnail, timer, touchcontrols, toucheditor, touchicons, touchlayout, tournamentapi, tournamentmedals, tournamentmenu, tr_leaderboard, trainer, typography, uidpool, uintToArr, upresetmenu, userinput, usermenu, userservice, util, victorypodium, visualizer, weaponcontainer, weaponcontentpanel, weaponprediction, weaponpredictioncontroller, whitelabel, wintertheme, xorshift128, xorshift128_seed, xpprogression, yellowcape, zombie };
export * as PIXI from "pixi.js";
