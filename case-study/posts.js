// The 30 posts shown in the phone. Edit captions here.
const POSTS = [
 {
  "day": 1,
  "title": "“Closer, always.” film",
  "where": "Instagram and Facebook video",
  "caption": "What if distance was never a barrier? Meet Kisiwa Connect: mobile, home and business internet, with a person to help you. Who would you like to feel closer to today?",
  "img": "posts/day-01.jpg",
  "video": "video/film-tall.mp4"
 },
 {
  "day": 2,
  "title": "Our logo pattern",
  "where": "Instagram and Facebook post",
  "caption": "Kisiwa means island. In our logo, two islands meet and make a doorway. That is how we see the water between us: not a gap, but a way through.",
  "img": "posts/day-02.jpg"
 },
 {
  "day": 3,
  "title": "Where do you connect most?",
  "where": "Instagram story poll",
  "caption": "Where do you connect most? At home, on the move or at work?",
  "img": "posts/day-03.jpg"
 },
 {
  "day": 4,
  "title": "Need internet?",
  "where": "Instagram and Facebook video",
  "caption": "Need internet at home? On your phone? At work? Tell us where you need it, and we will start from there.",
  "img": "posts/day-04.jpg",
  "video": "video/promo-1.mp4"
 },
 {
  "day": 5,
  "title": "Take your router out of the cupboard.",
  "where": "Instagram and Facebook post",
  "caption": "A small tip for today: take your router out of the cupboard. Put it somewhere open and high, near the middle of your home. Walls and doors can weaken the signal. Where is yours now?",
  "img": "posts/day-05.jpg"
 },
 {
  "day": 6,
  "title": "The family, a little closer.",
  "where": "Facebook and Instagram post",
  "caption": "Some calls are meant to last longer than the tea. Tell us who is at home and how you all use the internet. We will help you find a connection that fits.",
  "img": "posts/day-06.jpg"
 },
 {
  "day": 7,
  "title": "Which plan fits you?",
  "where": "Instagram and Facebook post",
  "caption": "Mobile, home or business? You don’t need the technical words. Send us one sentence about your day, and we will explain which one suits you and why.",
  "img": "posts/day-07.jpg"
 },
 {
  "day": 8,
  "title": "The lecture, a little closer.",
  "where": "Instagram post",
  "caption": "The lecture, the group chat and the message from home. Your phone carries all of it. Tell us how you study, and let’s find the plan that fits.",
  "img": "posts/day-08.jpg"
 },
 {
  "day": 9,
  "title": "Studying late?",
  "where": "Instagram story",
  "caption": "Studying late? Download your files before the evening.",
  "img": "posts/day-09.jpg"
 },
 {
  "day": 10,
  "title": "Talk to a real person.",
  "where": "Facebook and Instagram post",
  "caption": "Have a question about your connection? Ask a real person. No question is too small, and we will answer in plain words. Send us a message.",
  "img": "posts/day-10.jpg"
 },
 {
  "day": 11,
  "title": "Five questions before you choose",
  "where": "Facebook and Instagram picture series",
  "caption": "Choosing home internet? Ask these five questions first. 1. What will I pay each month? 2. What does installation cost? 3. Is there a data limit? 4. Who helps me if it stops? 5. Can I move it to a new home? Save this for later.",
  "img": "posts/day-11.jpg"
 },
 {
  "day": 12,
  "title": "The crossing is shorter in good company.",
  "where": "Instagram and Facebook post",
  "caption": "The crossing is shorter in good company. Who do you message first when the boat leaves?",
  "img": "posts/day-12.jpg"
 },
 {
  "day": 13,
  "title": "Calling family tonight?",
  "where": "Instagram and Facebook video",
  "caption": "Calling family tonight? Sit near the router, close the apps you are not using and put the light in front of you. Now they can really see you smile.",
  "img": "posts/day-13.jpg"
 },
 {
  "day": 14,
  "title": "What do you wish someone would explain?",
  "where": "Instagram story question box",
  "caption": "What do you wish someone would explain about the internet? Ask us here. We will answer next week.",
  "img": "posts/day-14.jpg"
 },
 {
  "day": 15,
  "title": "Running a business?",
  "where": "Facebook and Instagram video",
  "caption": "Payments wait. Orders wait. Customers wait. Your business shouldn’t have to. Tell us how your shop works, and let’s talk about business internet.",
  "img": "posts/day-15.jpg",
  "video": "video/promo-2.mp4"
 },
 {
  "day": 16,
  "title": "Your shop, a little closer.",
  "where": "Facebook and Instagram post",
  "caption": "A customer asks. A supplier calls. An order comes in. Stay in touch with all of them through the working day. What does your shop use the internet for most?",
  "img": "posts/day-16.jpg"
 },
 {
  "day": 17,
  "title": "Four things to write down first",
  "where": "Facebook and Instagram picture series",
  "caption": "Before you choose internet for your business, write down four things: how many people use it, which hours matter most, which jobs stop without it, and who you will call for help. Bring us your list.",
  "img": "posts/day-17.jpg"
 },
 {
  "day": 18,
  "title": "The team, a little closer.",
  "where": "Facebook link post",
  "caption": "One team, two places, one conversation. If your people work apart, tell us how you share files and hold meetings. We will help you plan the connection.",
  "img": "posts/day-18.jpg"
 },
 {
  "day": 19,
  "title": "What happens after you message us?",
  "where": "Instagram and Facebook picture series",
  "caption": "What happens after you message us? 1. A person reads it. 2. We ask how you use the internet. 3. We explain your options and the costs in writing. 4. You decide in your own time.",
  "img": "posts/day-19.jpg"
 },
 {
  "day": 20,
  "title": "True or false? A router works best inside a cupboard.",
  "where": "Instagram story quiz",
  "caption": "True or false? A router works best inside a cupboard. (Answer: false. Open space helps the signal.)",
  "img": "posts/day-20.jpg"
 },
 {
  "day": 21,
  "title": "Why is it slower in one room?",
  "where": "Instagram and Facebook post",
  "caption": "You asked, and we are answering. Today’s question: “Why is my internet slower in one room?” Often it is distance or thick walls. Try moving the router closer first. If that doesn’t help, ask us.",
  "img": "posts/day-21.jpg"
 },
 {
  "day": 22,
  "title": "Your world, a little closer.",
  "where": "Instagram and Facebook post",
  "caption": "Your people, your work, your plans. Your world, a little closer. Tell us where you want to begin.",
  "img": "posts/day-22.jpg"
 },
 {
  "day": 23,
  "title": "Closer, always.",
  "where": "Instagram story with link",
  "caption": "Home internet that keeps family in the room. Tap to find the right plan.",
  "img": "posts/day-23.jpg"
 },
 {
  "day": 24,
  "title": "Learning without limits.",
  "where": "Instagram video",
  "caption": "Learning without limits starts with one lesson. What are you learning this month?",
  "img": "posts/day-24.jpg",
  "video": "video/cut-24.mp4"
 },
 {
  "day": 25,
  "title": "Opportunities within reach.",
  "where": "Facebook video",
  "caption": "Every message from a customer is an open door. Is your business ready to answer?",
  "img": "posts/day-25.jpg",
  "video": "video/cut-25.mp4"
 },
 {
  "day": 26,
  "title": "Have three things near you",
  "where": "Facebook and Instagram post",
  "caption": "Ready to talk to us? Have three things near you: your location, the number of people who will connect, and what you use the internet for. That is all we need to begin.",
  "img": "posts/day-26.jpg"
 },
 {
  "day": 27,
  "title": "What stops you from changing your internet?",
  "where": "Instagram story poll",
  "caption": "What stops you from changing your internet? The cost, the time, or not knowing what to choose?",
  "img": "posts/day-27.jpg"
 },
 {
  "day": 28,
  "title": "Not sure? Good. Start here.",
  "where": "Instagram and Facebook post",
  "caption": "Not sure what to choose? That is a good place to start. Tell us how you use the internet on a normal day. We will compare the options with you, and you can take your time.",
  "img": "posts/day-28.jpg"
 },
 {
  "day": 29,
  "title": "Closer with every crossing.",
  "where": "Instagram story with link",
  "caption": "Closer with every crossing. Mobile internet for people on the move. Tap to find your plan.",
  "img": "posts/day-29.jpg"
 },
 {
  "day": 30,
  "title": "Thirty days. Thank you.",
  "where": "Instagram and Facebook post",
  "caption": "Thirty days ago we said hello. Thank you for every question and every message. We are still here, and a person is still answering. Closer, always.",
  "img": "posts/day-30.jpg"
 }
];
