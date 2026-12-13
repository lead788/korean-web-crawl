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
/** 사이트 크롤 접수 */
export function crawlSite(input: CrawlSiteInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCrawlJobInput {
	/** 접수 응답의 job_id. */
	job_id: string;
}
/** 크롤 결과 조회 */
export function getCrawlJob(input: GetCrawlJobInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface BatchScrapeInput {
	/** 가져올 페이지 주소 배열(최대 50개). */
	urls: unknown;
}
/** 여러 URL 배치 수집 */
export function batchScrape(input: BatchScrapeInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetBatchJobInput {
	/** 접수 응답의 job_id. */
	job_id: string;
}
/** 배치 결과 조회 */
export function getBatchJob(input: GetBatchJobInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForCrawl(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForBatch(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	mapSite(input: MapSiteInput, options?: ApickOptions): Promise<ApickResponse>;
	sitemap(input: SitemapInput, options?: ApickOptions): Promise<ApickResponse>;
	crawlSite(input: CrawlSiteInput, options?: ApickOptions): Promise<ApickResponse>;
	getCrawlJob(input: GetCrawlJobInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	batchScrape(input: BatchScrapeInput, options?: ApickOptions): Promise<ApickResponse>;
	getBatchJob(input: GetBatchJobInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForCrawl(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForBatch(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof mapSite;
export default main;
