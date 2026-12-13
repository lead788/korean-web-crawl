'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	mapSite: { path: "/rest/web_map", method: "POST" },
	sitemap: { path: "/rest/web_sitemap", method: "POST" },
	crawlSite: { path: "/rest/web_crawl", method: "POST" },
	getCrawlJob: { path: "/rest/web_jobs/status", method: "GET" },
	batchScrape: { path: "/rest/web_batch_scrape", method: "POST" },
	getBatchJob: { path: "/rest/web_jobs/status", method: "GET" },
};

/** 사이트 URL 지도 */
function mapSite(input, options) {
	return request(OPS.mapSite, input, options);
}

/** 사이트맵 URL 목록 */
function sitemap(input, options) {
	return request(OPS.sitemap, input, options);
}

/** 사이트 크롤 접수 */
function crawlSite(input, options) {
	return request(OPS.crawlSite, input, options);
}

/** 크롤 결과 조회 */
function getCrawlJob(input, options) {
	return request(OPS.getCrawlJob, input, options);
}

/** 여러 URL 배치 수집 */
function batchScrape(input, options) {
	return request(OPS.batchScrape, input, options);
}

/** 배치 결과 조회 */
function getBatchJob(input, options) {
	return request(OPS.getBatchJob, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForCrawl(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getCrawlJob({ job_id: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForBatch(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getBatchJob({ job_id: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		mapSite: bind(mapSite),
		sitemap: bind(sitemap),
		crawlSite: bind(crawlSite),
		getCrawlJob: bind(getCrawlJob),
		batchScrape: bind(batchScrape),
		getBatchJob: bind(getBatchJob),
		waitForCrawl: function (id, options) { return waitForCrawl(id, Object.assign({}, base, options)); },
		waitForBatch: function (id, options) { return waitForBatch(id, Object.assign({}, base, options)); },
	};
}

module.exports = mapSite;
module.exports.default = mapSite;
Object.assign(module.exports, { mapSite, sitemap, crawlSite, getCrawlJob, batchScrape, getBatchJob, waitForCrawl, waitForBatch, createClient, ApickError });
