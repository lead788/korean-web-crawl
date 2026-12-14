'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	mapSite: { path: "/rest/web_map", method: "POST" },
	sitemap: { path: "/rest/web_sitemap", method: "POST" },
	crawlSite: { path: "/rest/web_crawl", method: "POST" },
	batchScrape: { path: "/rest/web_batch_scrape", method: "POST" },
	generateLlmsTxt: { path: "/rest/web_llmstxt", method: "POST" },
};

/** 사이트 URL 지도 */
function mapSite(input, options) {
	return request(OPS.mapSite, input, options);
}

/** 사이트맵 URL 목록 */
function sitemap(input, options) {
	return request(OPS.sitemap, input, options);
}

/** 사이트 전체 페이지 본문 모으기 */
function crawlSite(input, options) {
	return request(OPS.crawlSite, input, options);
}

/** 여러 URL 본문 한 번에 읽기 */
function batchScrape(input, options) {
	return request(OPS.batchScrape, input, options);
}

/** 사이트 llms.txt 만들기 */
function generateLlmsTxt(input, options) {
	return request(OPS.generateLlmsTxt, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		mapSite: bind(mapSite),
		sitemap: bind(sitemap),
		crawlSite: bind(crawlSite),
		batchScrape: bind(batchScrape),
		generateLlmsTxt: bind(generateLlmsTxt),
	};
}

module.exports = mapSite;
module.exports.default = mapSite;
Object.assign(module.exports, { mapSite, sitemap, crawlSite, batchScrape, generateLlmsTxt, createClient, ApickError });
