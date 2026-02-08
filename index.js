import{a as l,S as u,i as a}from"./assets/vendor-Z6SuAarM.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))o(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function e(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(t){if(t.ep)return;t.ep=!0;const s=e(t);fetch(t.href,s)}})();l.defaults.baseURL="https://pixabay.com/api";const d=new URLSearchParams({key:"54497061-8a3f1039e79f08659d000d130",image_type:"photo",lang:"en",orientation:"horizontal",safesearch:!0});function g(n){return l.get(`/?${d}&q=${n}`).then(r=>r.data.hits).catch(r=>{var e,o;return console.log(r),console.log((e=r.response)==null?void 0:e.status),console.log((o=r.response)==null?void 0:o.statusText),r})}const c=document.querySelector(".loader");var m=new u(".gallery a",{});function f(n){const r=n.map(e=>`
	<li>
		<a href="${e.largeImageURL}">
			<img src="${e.webformatURL}" alt="${e.tags}">
		</a>
		<div class="captions">
			<p><strong>Likes:</strong> ${e.likes}</p>
			<p><strong>views:</strong> ${e.views}</p>
			<p><strong>Comments:</strong> ${e.comments}</p>
			<p><strong>Downloads:</strong> ${e.downloads}</p>
		</div>
	</li>`).join("");return document.querySelector(".gallery").innerHTML=r,m.refresh(),0}function p(){document.querySelector(".gallery").innerHTML=""}function h(){c.classList.remove("hidden")}function y(){c.classList.add("hidden")}const L=document.querySelector(".form");L.addEventListener("submit",w);function w(n){n.preventDefault();const e=n.target.elements["search-text"].value;e.trim()!==""&&(p(),h(),g(e).then(o=>{o.length===0?a.error({title:"",position:"topRight",message:"Sorry, there are no images matching your search query. Please try again!"}):f(o)}).catch(o=>{a.error({title:"Error",message:"Something went wrong.",position:"topRight"}),console.log(o),console.log(o.status),console.log(o.statusText)}).finally(()=>{y()}))}
//# sourceMappingURL=index.js.map
