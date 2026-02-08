import{a as l,S as u,i as a}from"./assets/vendor-Z6SuAarM.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function r(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(e){if(e.ep)return;e.ep=!0;const o=r(e);fetch(e.href,o)}})();l.defaults.baseURL="https://pixabay.com/api";const d=new URLSearchParams({key:"54497061-8a3f1039e79f08659d000d130",image_type:"photo",lang:"en",orientation:"horizontal",safesearch:!0});function f(n){return l.get(`/?${d}&q=${n}`).then(t=>t.data.hits).catch(t=>(console.log(t),console.log(t.status),console.log(t.statusText),t))}const c=document.querySelector(".loader");var g=new u(".gallery a",{});function m(n){const t=n.map(r=>`
	<li>
		<a href="${r.largeImageURL}">
			<img src="${r.webformatURL}" alt="${r.tags}">
		</a>
		<div class="captions">
			<p><strong>Likes:</strong> ${r.likes}</p>
			<p><strong>views:</strong> ${r.views}</p>
			<p><strong>Comments:</strong> ${r.comments}</p>
			<p><strong>Downloads:</strong> ${r.downloads}</p>
		</div>
	</li>`).join("");return document.querySelector(".gallery").innerHTML=t,g.refresh(),0}function p(){document.querySelector(".gallery").innerHTML=""}function h(){c.classList.remove("hidden")}function y(){c.classList.add("hidden")}const L=document.querySelector(".form");L.addEventListener("submit",w);function w(n){n.preventDefault();const r=n.target.elements["search-text"].value;r.trim()!==""&&(p(),h(),f(r).then(s=>{s.length===0?a.error({title:"",position:"topRight",message:"Sorry, there are no images matching your search query. Please try again!"}):m(s)}).catch(s=>{a.error({title:"Error",message:"Something went wrong.",position:"topRight"}),console.log(s),console.log(s.status),console.log(s.statusText)}).finally(()=>{y()}))}
//# sourceMappingURL=index.js.map
