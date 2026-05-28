<template>
	<footer class="mainFooter">
		<div class="container mainFooter__wrapper">
			<div class="mainFooter__items mainFooter__items-mob">
				<a class="mainFooter__item" href="#" v-for="item in object.items">{{ item.name }}</a>
			</div>
			<div class="mainFooter__top g-flex">
				<div class="mainFooter__logo-wr">
					<a class="mainFooter__logo" href="/">
						<img src="@/assets/svg/RBDelivery__logo.svg">
						<h2>FromBoard Delivery</h2>
					</a>
					<p>2023 © Ни одно право не защищено, копируйте сколько влезет</p>
				</div>
				<div class="mainFooter__items">
					<a class="mainFooter__item" href="#" v-for="item in object.items">{{ item.name }}</a>
				</div>
				<div class="mainFooter__tel-wr">
					<a class="mainFooter__tel" href="#">+7 (800) 123 45-67</a>
					<p class="mainFooter__telText">Звонки по России бесплатны</p>
				</div>
			</div>
			<div class="mainFooter__bottom">
				<p class="mainFooter__bottom-warning">НЕ ЯВЛЯЕТСЯ ПУБЛИЧНОЙ ОФЕРТОЙ. Просим обратить внимание на то, что цены носят информационный и ознакомительный характер, а значит ни в какой мере не являются публичной офертой, которая определена в ст. 437 ГК РФ. Вся информация на сайте может содержать неточности, орфографические и иные ошибки, она не является полной, окончательно и исчерпывающей</p>
				<p class="mainFooter__bottom-autor">Разработкой макета занимался Васильев Александр | Что-то на IT’шном</p>
			</div>
		</div>
	</footer>
</template>

<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()
</script>

<style lang="scss" scoped>
	@use "mainFooter.scss"
</style>