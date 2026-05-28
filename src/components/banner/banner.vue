<template>
	<section class="banner">
		<div class="banner__wrapper container">
			<div class="banner__info">
				<div class="banner__text">
					<h1 class="banner__title">Без проблемная доставка купленных вещей из США, Европы и Азии в Россию</h1>
					<p class="banner__subTitle">Сэкономьте на покупках и наслаждайтесь мировыми брендами — наш сервис позволяет вам легко и удобно заказывать товары со всего мира и получать их в России</p>
				</div>
				<img class="banner__image" src="@/assets/images/FBDelivery__baner-bg.png">
			</div>
			<div class="banner__calculator">
				<div class="banner__calculator-wr">
					<h2 class="banner__calc-title">Калькулятор доставки</h2>
					<p class="banner__calc-subTitle">Посчитайте, сколько будет стоить перевозка покупки из зарубежа</p>
					<div class="banner__form">
						<input class="banner__input-name" type="text" placeholder="Имя">
						<div class="banner__input-wraper">
							<input type="text" placeholder="Почта">
							<input type="text" placeholder="Телефон">
							<input type="text" placeholder="Общая площадь, м²">
							<input type="text" placeholder="Вес, кг">
							<input type="text" placeholder="Страна покупки">
							<input type="text" placeholder="Город покупки">
							<input type="text" placeholder="Область доставки">
							<input type="text" placeholder="Город доставки">
						</div>
					</div>
					<button class="banner__makeOrder">Заказать расчёт</button>
				</div>
			</div>
		</div>
	</section>
</template>
<style lang="scss" scoped>
	@use "banner.scss"
</style>