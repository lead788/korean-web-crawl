export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface MapSiteInput {
	/** 사이트 첫 화면 주소. */
	url: string;
	/** 돌려받을 URL 수(1~5000, 기본 500). */
	limit?: number;
	/** URL 에 포함될 문자열 필터. */
	search?: string;
}
/** 사이트 URL 지도 */
export function mapSite(input: MapSiteInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SitemapInput {
	/** 사이트 첫 화면 주소. */
	url: string;
	/** 돌려받을 URL 수(1~5000, 기본 500). */
	limit?: number;
	/** URL 에 포함될 문자열 필터. */
	search?: string;
}
/** 사이트맵 URL 목록 */
export function sitemap(input: SitemapInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CrawlSiteInput {
	/** 탐색을 시작할 페이지 주소. */
	url: string;
	/** 모을 페이지 수(1~200, 기본 25). */
	limit?: number;
	/** 따라갈 깊이(0~3, 기본 1). */
	max_depth?: number;
}
/** 사이트 전체 페이지 본문 모으기 */
export function crawlSite(input: CrawlSiteInput, options?: ApickOptions): Promise<ApickResponse>;

export interface BatchScrapeInput {
	/** 가져올 페이지 주소 배열(최대 50개). */
	urls: unknown;
}
/** 여러 URL 본문 한 번에 읽기 */
export function batchScrape(input: BatchScrapeInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GenerateLlmsTxtInput {
	/** 사이트 첫 화면 주소. */
	url: string;
	/** 읽을 페이지 수(1~50, 기본 10). */
	max_urls?: number;
	/** true 면 llms-full.txt(본문 전체)도 만듭니다. */
	show_full_text?: boolean;
}
/** 사이트 llms.txt 만들기 */
export function generateLlmsTxt(input: GenerateLlmsTxtInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	mapSite(input: MapSiteInput, options?: ApickOptions): Promise<ApickResponse>;
	sitemap(input: SitemapInput, options?: ApickOptions): Promise<ApickResponse>;
	crawlSite(input: CrawlSiteInput, options?: ApickOptions): Promise<ApickResponse>;
	batchScrape(input: BatchScrapeInput, options?: ApickOptions): Promise<ApickResponse>;
	generateLlmsTxt(input: GenerateLlmsTxtInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof mapSite;
export default main;
