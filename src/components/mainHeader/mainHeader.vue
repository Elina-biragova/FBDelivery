<template>
	<header class="mainHeader" :class="{'active': isShow}">
		<div class="container g-flex mainHeader__wrapper">
			<div class="mainHeader__top g-flex">
				<a class="mainHeader__logo" href="/">
					<img src="@/assets/svg/RBDelivery__logo.svg">
					<h2>FromBoard Delivery</h2>
				</a>
				<div class="mainHeader__top-info g-flex">
					<p class="mainHeader__text">Доставляем товары из заграницы в Россию Стоимость от 550 рублей за заказ 1 $ = 93 ₽ | 1 € = 99 ₽ | 1 ¥ = 13 ₽</p>
					<div class="mainHeader__line"></div>
					<div class="mainHeader__top-wrap">
						<div class="mainHeader__mobWrap g-flex">
							<a class="mainHeader__tel" href="tel:78001234567">
								<h2>+7 (800) 123 45-67</h2>
							</a>
							<div class="mainHeader__burger" :class="{'active': isShow}" @click="showBurger">
								<div class="mainHeader__burger-line"></div>
								<div class="mainHeader__burger-line"></div>
								<div class="mainHeader__burger-line"></div>
							</div>
							<div class="mainHeader__mobMenu" :class="{'active': isShow}">
								<div class="mainHeader__containerMob">
									<div class="mainHeader__bottom mainHeader__mobBottom g-flex">
										<div class="mainHeader__items">
											<a class="mainHeader__item" href="#" v-for="item in object.items">{{ item.name }}</a>
										</div>
										<a class="mainHeader__request" href="#">Оставить заявку</a>
									</div>
									<div class="mainHeader__extraBottomMob mainHeader__extraBottomMobmenu g-flex">
										<p>Доставляем товары из заграницы в Россию</p>
										<p>Стоимость от 550 рублей за заказ</p>
										<p>1 $ = 93 ₽ | 1 € = 99 ₽ | 1 ¥ = 13 ₽</p>
									</div>
								</div>
							</div>
						</div>
						<p class="mainHeader__freeTel">Звонки по России бесплатны</p>
					</div>
				</div>
			</div>
			<div class="mainHeader__bottom g-flex">
				<div class="mainHeader__items">
					<a class="mainHeader__item" href="#" v-for="item in object.items">{{ item.name }}</a>
				</div>
				<a class="mainHeader__request" href="#">Оставить заявку</a>
			</div>
			<div class="mainHeader__extraBottomMob g-flex">
				<p>Доставляем товары из заграницы в Россию</p>
				<p>Стоимость от 550 рублей за заказ</p>
				<p>1 $ = 93 ₽ | 1 € = 99 ₽ | 1 ¥ = 13 ₽</p>
			</div>
		</div>
	</header>
</template>

<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()

	const isShow = ref(false)
	const showBurger = () => { isShow.value = !isShow.value }
</script>

<style lang="scss">
	@use "mainHeader.scss"
</style>