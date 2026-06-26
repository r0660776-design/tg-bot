require('dotenv').config();

const { parse } = require('dotenv');
const { Bot, GrammyError,HttpError, Keyboard, InlineKeyboard,} = require('grammy');
const bot = new Bot(process.env.token);

const {hydrate} = require('@grammyjs/hydrate');
bot.use(hydrate());

bot.api.setMyCommands([
    {
        command: 'start',
        description: 'start'
    },
    {
        command: 'menu',
        description: 'choose bumber'
    }
])

bot.command('start',async (ctx) => {
    await ctx.reply('привет я бот который ищет скидки в интернет магазинах дай мне ссылку и я найду все возможныйе скидки') 
});

const menukey = new InlineKeyboard().text('статус заказа', 'order status').text('поддержка', 'support')
const back = new InlineKeyboard().text('назад', 'back')

bot.command('menu', async (ctx) =>{
    await ctx.reply('выберете пункт', {
        reply_markup: menukey,
    });
    await ctx.answer();
});

bot.callbackQuery('order-status', async (ctx) =>{
    await ctx.editMessageText('статус заказа в пути',{
        reply_markup: back,
    });
    await ctx.answerCallbackQuery();
});

bot.callbackQuery('support', async (ctx) =>{
    await ctx.editMessageText('напишите нам',{
        reply_markup: back,
    });
    await ctx.answerCallbackQuery();
});

bot.callbackQuery('back', async (ctx) => {
    await ctx.editMessageText('выбери пункт', {
        reply_markup:menukey ,
    });
    await ctx.answerCallbackQuery()
});

bot.catch((err) => {
    const ctx = err.ctx;
    console.log("error while handleing update")
    const e = err.ctx;

    if ( e instanceof GrammyError){
        console.log("error in requiest: ", e.description);
    } else if (e instanceof GrammyError){
        console.log("Could not connect to Telegram", e)
    } else {
        console.log("unnoun error", e);
    }
});


bot.start();
console.log('Bot is running...');