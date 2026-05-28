import { defineStore } from 'pinia'
import { ref } from 'vue'

import advantagesImg1 from "@/assets/svg/FB__advantageImg1.svg"
import advantagesImg2 from "@/assets/svg/FB__advantageImg2.svg"
import advantagesImg3 from "@/assets/svg/FB__advantageImg3.svg"
import advantagesImg4 from "@/assets/svg/FB__advantageImg4.svg"
import advantagesImg5 from "@/assets/svg/FB__advantageImg5.svg"
import advantagesImg6 from "@/assets/svg/FB__advantageImg6.svg"
import quialityImg1 from "@/assets/images/FB__quialityImg1.png"
import quialityImg2 from "@/assets/images/FB__quialityImg2.png"
import quialityImg3 from "@/assets/images/FB__quialityImg3.png"
import quialityImg4 from "@/assets/images/FB__quialityImg4.png"
import reviewImg from "@/assets/svg/FB__reviewImg.svg"

export const useMainDataStore = defineStore('mainData', () => {

    const items = ref([
        { name: 'Калькулятор', },
        { name: 'О нас', },
        { name: 'Гарантии', },
        { name: 'Отзывы', },
    ])
    const qualities = ref([
        {
            image: quialityImg1,
            title: 'Свидетельство о регистрации в РФ'
        },
        {
            image: quialityImg2,
            title: 'Свидетельство о регистрации в США'
        },
        {
            image: quialityImg3,
            title: 'Свидетельство о регистрации в Китае'
        },
        {
            image: quialityImg4,
            title: 'Свидетельство о регистрации в Великобритнии'
        },
    ])
    const advantages = ref([
        {
            image: advantagesImg1,
            title: 'Растоможка груза',
            subTitle: 'Мы берём на себя все формальности и бумажную волокиту, связанную с растаможкой груза'
        },
        {
            image: advantagesImg2,
            title: 'Надёжная упаковка',
            subTitle: 'Все товары упаковываются нашими специалистами с особым вниманием к деталям, гарантируя, что они дойдут в безопасности и в отличном состоянии'
        },
        {
            image: advantagesImg3,
            title: 'Быстро и выгодно',
            subTitle: 'Мы предлагаем быструю и выгодную доставку, чтобы вы могли насладиться покупками как можно скорее.'
        },
        {
            image: advantagesImg4,
            title: 'Удобный сервис',
            subTitle: 'Стремимся сделать процесс доставки максимально удобным для вас, чтобы опыт остался приятным и беззаботным'
        },
        {
            image: advantagesImg5,
            title: 'Прозрачность работы',
            subTitle: 'Мы предоставляем полный контроль над каждым этапом доставки, от момента заказа до момента прибытия заказа'
        },
        {
            image: advantagesImg6,
            title: 'Страхование груза',
            subTitle: 'Наше страхование обеспечивает полную защиту и покрытие почти все неприятные и неожиданные ситуации'
        },
    ])
    const reviews = ref([
        {
            text: 'Я заказала последний iPhone из США через ваш сервис, и доставка прошла быстро и без каких‑либо проблем. Гарантии качества и надёжная упаковка сделали мой опыт покупки невероятно позитивным',
            user: 'Анна',
            image: reviewImg
        },
        {
            text: 'Я уже несколько лет заказываю дизайнерскую одежду из Франции через ваш сервис, и он никогда меня не подводил. Важно иметь надёжную компанию, которая позаботится о вашем заказе и предоставит все необходимые документы для ввоза в Россию',
            user: 'Алексей',
            image: reviewImg
        },
        {
            text: 'Я уже несколько лет заказываю дизайнерскую одежду из Франции через ваш сервис, и он никогда меня не подводил. Важно иметь надёжную компанию, которая позаботится о вашем заказе и предоставит все необходимые документы для ввоза в Россию',
            user: 'Ольга',
            image: reviewImg
        },
        {
            text: 'Я заказала последний iPhone из США через ваш сервис, и доставка прошла быстро и без каких‑либо проблем. Гарантии качества и надёжная упаковка сделали мой опыт покупки невероятно позитивным',
            user: 'Алексей',
            image: reviewImg
        },
        {
            text: 'Я заказала последний iPhone из США через ваш сервис, и доставка прошла быстро и без каких‑либо проблем. Гарантии качества и надёжная упаковка сделали мой опыт покупки невероятно позитивным',
            user: 'Алексей',
            image: reviewImg
        },
    ])

    return { items, qualities, advantages, reviews }
})