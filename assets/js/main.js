/*===== MENU SHOW =====*/
const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId),
        nav = document.getElementById(navId);

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("show");
        });
    }
};
showMenu("nav-toggle", "nav-menu");

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll(".nav__link");

function linkAction() {
    const navMenu = document.getElementById("nav-menu");
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove("show");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll("section[id]");

const scrollActive = () => {
    const scrollDown = window.scrollY;

    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute("id"),
            sectionsClass = document.querySelector(
                ".nav__menu a[href*=" + sectionId + "]"
            );

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionsClass.classList.add("active-link");
        } else {
            sectionsClass.classList.remove("active-link");
        }
    });
};
window.addEventListener("scroll", scrollActive);

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: "top",
    distance: "60px",
    duration: 2000,
    delay: 200,
    //     reset: true
});

sr.reveal(".home__data, .about__img, .skills__subtitle, .skills__text", {});
sr.reveal(".home__img, .about__subtitle, .about__text, .skills__img", {
    delay: 400,
});
sr.reveal(".home__social-icon", { interval: 200 });
sr.reveal(".skills__data, .work__img, .contact__input", { interval: 200 });
// Reveal untuk DOA
sr.reveal('.doa__content', { delay: 200 });
sr.reveal('.contact__info', { delay: 200 });
sr.reveal('.doa__pagination', { delay: 200 });
sr.reveal('.journal__pagination', { delay: 200 });
sr.reveal('.journal__content', { delay: 200 });
sr.reveal('.journal__list', { delay: 200 });
sr.reveal('.journal__form', { delay: 200 });
// Tambahkan ScrollReveal
sr.reveal('.dimensi__item', { delay: 200 });
sr.reveal('.dimensi__list', { delay: 200 });
sr.reveal('.dimensi__pagination', { delay: 200 });

/*===== CONTACT FORM TO WHATSAPP =====*/
const sendBtn = document.getElementById("sendBtn");
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".modal .close");

sendBtn.addEventListener("click", () => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validasi hanya Name & Message
    if (!name || !message) {
        modal.style.display = "block";
        return;
    }

    const whatsappNumber = "6285706800428"; // ganti dengan nomor kamu
    let text = `Hi Dika,%0AName: ${name}`;
    if (email) text += `%0AEmail: ${email}`; // hanya ditambahkan kalau tidak kosong
    text += `%0AMessage: ${message}`;

    const url = `https://wa.me/${whatsappNumber}?text=${text}`;
    window.open(url, "_blank");
});

// Close modal
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});
window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});

/*===== DOA FEATURE =====*/
const doaList = [
    {
        title: "Morning Prayer",
        text: `Almighty and loving Father God, at the beginning of this day I come before You with a heart full of gratitude for the life and health that You have still given me. Thank You for the night's rest that You give and for the new opportunity to start this day in the light of Your love. Guide me so that throughout the day I can carry out all my duties, obligations and responsibilities with a sincere heart and pure intentions. May every word spoken, every thought that arises, and every work that I do always glorify Your name and be a blessing to my fellow man. Keep me from the temptation of evil, from arrogant and selfish attitudes, and from all sins that distance me from Your love. Grant me the humility to want to learn from every event that occurs today, the courage to choose the right thing, and patience in facing all difficulties and challenges. O Lord, make me an instrument of Your peace, so that my presence in my family, at work, and in society will be a real sign of the living love of Christ. Pour out Your Holy Spirit so that I will be more steadfast in walking in the path of truth, more willing to sacrifice for others, and more faithfully serving You. Hopefully, through my prayers, work and struggles throughout the day, my life will be increasingly united with Your will and ultimately lead me to eternal happiness with You. For the sake of Christ, our Lord and Intercessor, now and for all time. Amen. `,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Afternoon Prayer",
        text: `God the Father who is merciful and full of love, this afternoon when the sun begins to set and the world is slowly covered by night, we come to You with hearts full of gratitude for all the grace that You have bestowed throughout this day; gratitude for life, health, work, family, and every opportunity to take part in Your work of love in the world. We admit all the weaknesses, sins and negligence that we have done in thoughts, words and deeds, and humbly ask for forgiveness so that You will purify our hearts and guide us back to the right path. Merciful Father, accept all our toil, ups and downs, successes and failures today as an offering of thanks before You, and guide us to be able to learn from today's experiences to become wiser and humbler. Protect our family, friends and everyone we love from all dangers tonight; Pour out Your peace in the hearts of everyone who is anxious, give comfort to those who mourn, strength to the sick, and hope to the hopeless. Hopefully, in the tranquility of this night, we will be able to reflect on Your never-ending love, strengthen our faith in Christ Your Son, and open our hearts to the work of the Holy Spirit who always guides our steps. With full trust we surrender ourselves, our entire lives, and our rest tonight into Your providential hands, because only in You do we find true protection and eternal peace. For the sake of Christ, our Lord and Intercessor, now and throughout all time. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Night Prayer",
        text: `God the all-loving Father, at the end of this day I come before Your presence with humility and deep gratitude, because throughout the day You have been willing to guard my steps, guide my thoughts, and strengthen my faith in the midst of all the work, encounters, and challenges that I experience. In the light of Your love I learn to accept every event as an opportunity to glorify Your name, even though in weakness I often fall into sin, negligence and impatience. So tonight I ask for Your unlimited forgiveness, so that all the mistakes and mistakes of today You will erase with Your mercy. I surrender all my family, friends and neighbors to Your protection; protect them from danger, disease, and the power of darkness that threatens body and soul. Faithful Father, bless my night's rest, restore my body's strength, strengthen my heart in faith, and wake me up tomorrow with a new spirit to carry out works of love and service for others. May your angels guard and cover us with peace throughout the night, so that even when we sleep we will remain in your holy presence. For the sake of Christ, our Lord and Intercessor. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer Before Worship",
        text: `Almighty and merciful Father God, at this holy moment we gather before You to prepare ourselves to enter the celebration of faith, namely holy and great worship. We face You with hearts full of gratitude for all the grace, blessings and protection that You always bestow throughout our lives, both in joy and sorrow, in light and darkness. Father, sanctify our thoughts, words and deeds, so that in this worship we are worthy to praise and glorify Your name. We ask you, keep us away from all physical and spiritual disturbances, calm our hearts from all anxiety, strengthen our faith from all weaknesses, and open our spiritual ears to listen to Your words with full attention and obedience. May Your Holy Spirit be with us, guiding our every prayer, song and offering, so that everything we recite and sing does not just come from our lips, but is truly born from a heart full of love for You. May this service renew our lives, strengthen our brotherhood, confirm our hope, and make us witnesses of Christ's love in the world. By Christ, our Lord and Mediator, who with You and the Holy Spirit, lives and reigns, now and for all time. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer After Worship",
        text: `Most Holy Father God, we give thanks sincerely because You have allowed us to take part in this holy celebration. You have given us the grace to listen to Your holy words, sing praises to Your greatness, and be united in prayer with all Your people. We believe that Your loving presence has accompanied us throughout this service, confirming our faith, strengthening our hope, and kindling love in our hearts. Hopefully what we hear and think about is truly embedded in our hearts, so that it produces real fruit in our daily lives, in the form of obedience to Your will, willingness to serve others, patience in suffering, and perseverance in prayer. We ask, Father, not to let us only be hearers of the word, but also to be faithful doers of the word. Guide our steps so that our every word, deed and thought today and in the future becomes a real testimony of the love of Christ who has saved us. Protect us from all temptations and weaknesses that can distance us from You, and strengthen our hearts to keep walking on the path of truth. Pour out Your Holy Spirit so that we can live in true brotherhood, love each other without limits, and maintain peace in the midst of a world that is thirsty for Your love. May the worship we have just celebrated not stop only within the walls of the church, but continue in all aspects of our lives: at home, at work, in society, so that Your name will be increasingly glorified. We surrender all our toil and the struggles of our lives into Your organizing hands, with the belief that You are the one who maintains, guides and perfects everything for our good. For the sake of Christ, our Lord and Intercessor. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer Before Work",
        text: `Almighty Father God, at the beginning of this working day I come before Your presence with humility and gratitude for the life and opportunities You have given me; You have awakened me from a night's rest and guided me with Your steadfast love until now, so now I offer all the time, energy, thoughts and work that I will do throughout the day so that everything becomes a holy and acceptable offering before You. Guide me to be able to work honestly, diligently and responsibly, so that I can carry out every task entrusted to me as well as possible for the welfare of others and the glory of Your name. Keep me from laziness, envy, arrogance, and all weaknesses that can hinder me from serving You; May Your Holy Spirit always enlighten my mind so that I can make wise decisions, control my words so that they always bring peace, and guide my actions so that they become a sign of Your love and goodness in the world. Lord Jesus Christ, who also worked in the land of Nazareth with Saint Joseph, guide me so that through today's work I will become more like You in humility, loyalty and sacrifice, and more open to serving others sincerely. May every success lead me to gratitude, every failure lead me to humility, and every challenge teach me to trust in You even more. Loving Father, accept my prayer and offering, accompany my steps today, and may my work always be a means to glorify Your name now and forever. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer After Work",
        text: `Almighty and loving Father God, this afternoon after we have finished the work and tasks that you have entrusted to us, we come with hearts full of gratitude and humility to offer all the hard work, effort and energy that we have devoted throughout the day. We realize that without Your grace and holy providence, we would not be able to do anything, because from You we receive health, strength, and the opportunity to work. Forgive all our shortcomings, mistakes and negligence in carrying out our obligations, both towards others and towards You, especially if we are less patient, less diligent or less loving in our duties. Sanctify the results of our work so that it will benefit many people, be a blessing, and bring peace. May we not only seek worldly gain, but will increasingly be directed towards the eternal goal of life, namely uniting with You in perfect love. We ask, Father, that You will strengthen our tired bodies and souls, and fill our hearts with Your joy and peace. Hopefully this rest time will be an opportunity to restore energy and renew our spirit of service, so that tomorrow we can return to work for the glory of Your name and the welfare of others. By Christ, our Lord and Mediator, who lives and reigns with You in the fellowship of the Holy Spirit, now and throughout all time. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer Before Studying",
        text: `God the Father, who is all-kind and full of wisdom, at this time we come before Your presence to ask for blessings before we start our learning activities. We realize that all true knowledge and wisdom comes from You, so open our hearts and minds so that we are able to receive knowledge with humility, full attention and pure enthusiasm. Pour out Your Holy Spirit to enlighten our minds so that we not only gain worldly knowledge, but also the wisdom to use it for the good and glory of Your name. Keep us from laziness, arrogance and carelessness, so that we are not bound by intellectual arrogance, but remain humble and grateful for every understanding that You have given us. Strengthen our intention to study not for the sake of personal arrogance, but to develop the talents that You have entrusted to us so that in the future we can present them again as a useful service to others. May every time we devote to learning become an opportunity to become more familiar with Your great work in creation, to increasingly appreciate the gift of knowledge that You have entrusted us with, and to further strengthen our faith in Christ, the True Teacher. O Father, accompany us in every effort and toil of learning, guide our thoughts, words and actions to bear fruit in true wisdom, for the sake of Christ, our Lord and Intercessor. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer After Studying",
        text: `Almighty and loving Father God, at the end of this study time we come before Your presence with hearts full of gratitude because You have given us the opportunity, health and ability to gain knowledge. We offer all the hard work, thoughts and efforts that we have made to You as a form of our gratitude and devotion. We realize that without the light of Your Holy Spirit, our minds will remain dark, and without Your loving guidance, nothing we learn will provide true meaning to our lives. So, O Father, bless every knowledge we gain today so that it doesn't just stop at mastering reason, but also shapes our hearts to be wiser, humbler and more loving in serving others. Hopefully all the understanding we receive today can lead us to know You better, the Source of Truth, and strengthen our steps in living life according to Your will. Forgive all our weaknesses in studying, whether due to lack of perseverance, lack of patience, or because of the arrogance that sometimes arises in our hearts. Make this knowledge a means to build a more just, peaceful and fraternal world. We also ask, O Lord, that what we have learned today can be useful for our future, our families, Your Church, and our nation. Illuminate our path forward, so that every step we take is always under Your protection and every effort we make is dedicated only to the glory of Your name. For the sake of Christ, our Lord and Intercessor, now and throughout all time. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer in Doubt",
        text: `God the Father who is full of love and faithfulness, when our hearts are filled with doubt, we come to bow before You to ask for the light of Your Holy Spirit. You know the deepest contents of our hearts, all the anxieties, fears and uncertainties that make our steps falter. In the midst of a path that feels dark and full of doubt, we ask that You would guide us with the light of Your wisdom. Don't let us walk according to our own limited thoughts, but guide us to have the courage to entrust all plans and decisions solely into the hands of Your divine providence. We realize that Your will is always the best, even though we often don't understand it at the moment. So, Father, strengthen our faith so that we don't get lost in fear, strengthen our hope so that we remain faithful in waiting for Your help, and kindle love in our hearts so that in every choice and step, we always seek what is pleasing to You and brings goodness to others. Forgive us if this doubt is born from the weakness of our faith, and teach us to learn to be silent in prayer, listening to Your gentle but sure voice guiding our life path. Hopefully in all things, we dare to say: "O Father, Your will be done, not ours," because we believe that You are the one who holds the future, You are the one who directs our lives towards salvation, and You are the only source of true peace. For the sake of Christ, our Lord and Intercessor. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer in Failure",
        text: `O loving and provident Father, I now come before You with a wounded heart because of the failure that has befallen me. All the efforts I have made, all the hard work I have given, have not yielded the results I had hoped for. I feel weak, disappointed, and even doubtful of my own abilities, but in this moment I realize that You, Father, are the true support who never abandons Your children. I believe that this failure is not the end of everything, but rather part of Your greater plan to guide me to the path of salvation and true happiness. Teach me to see each failure not as a curse, but as an opportunity to learn humility, to surrender more deeply, and to realize that everything depends not on my own strength but on Your grace. Give me the courage to rise again, to plan my steps with steadfast faith, and to keep fighting with unwavering hope. Hopefully in this failure I will not close my heart to others, but will become more sensitive to the suffering of others, so that in my weakness I find the strength to comfort and support those who are also hurting. O Father, lead me to always look at the cross of Christ, because in the cross there is victory, and in wounds there is healing. Accept all this disappointment and sadness as a pure offering before You, and make me a person who is more patient, wiser, and stronger in Your love. By Christ, our Lord and Savior, who lives and reigns throughout all time. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer in Loneliness",
        text: `God the all-loving Father, in the silence and loneliness of my heart I come to face You, surrendering all the feelings of emptiness and anxiety that burden my soul. You know the deepest contents of my heart, even before I express them in words, so look at me with Your compassion and comfort me with Your strengthening presence. In the midst of feeling abandoned and alone, I believe that You never abandon Your people, because Your faithful love is eternal and Your comfort always flows to anyone who seeks Your face. Give me the grace to make this loneliness an opportunity to get closer to You, so that I learn to listen to the voice of Your Holy Spirit who speaks in silence, guides me to remain faithful in prayer, and strengthens me not to despair. O Lord, keep me from feeling futile, from the temptation to run away from reality, and from all despair that would distance me from Your love. Teach me to see that even though humans may not always understand me, You always receive me with love and mercy. May this loneliness grow a purer longing for Your presence, so that my heart will be filled with true peace that only comes from You. Strengthen my faith so that I can see that loneliness is not the end, but a path to a deeper encounter with You, the Source of life and true love. With firm hope in You, I surrender all the solitude of my life, trusting that You will turn it into an opportunity to experience soul-soothing intimacy with You. For the sake of Christ, our Lord and Intercessor, now and throughout all time. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer in Times of Illness/Suffering",
        text: `O loving and merciful Father, at this time when physical weakness feels so heavy and suffering oppresses the soul, I come to You in all humility to ask for comfort and strength. You are the source of life and hope; no pain or emotional wound is hidden from You. You know the pain I experience, the anxiety that clouds my mind, and the weakness that makes me helpless. Yet, in the midst of this weakness, I believe that Your faithful love never leaves me. You sent Your only Son, Jesus Christ, who willingly suffered and died on the cross to atone for the sins of humanity, and through His wounds we find healing. Therefore, in full faith in You, I surrender all this suffering to be united with the passion of Christ, so that it may become an acceptable sacrifice for the salvation of the world. If You desire healing, I accept it as a sign of Your love and care; but if You want me to continue carrying this cross, give me a heart that is steadfast, patient and faithful, so that I can live it with unwavering hope. Pour out the grace of Your Holy Spirit so that I can continue to find peace in the midst of pain, remain grateful in the midst of suffering, and continue to love others who also suffer. Don't let this weakness of body and soul make me despair, but instead make this time a path of purification that brings me closer to You. I believe, O Father, that suffering is never in vain when offered to You, but becomes a path to resurrection and eternal life. Hold my hand, accompany me with Your love, and let me rest in the shade of Your grace that heals and strengthens. For the sake of Christ, our Lord and Intercessor. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer in Success/Joy",
        text: `O loving Father God and source of all goodness, as our hearts are filled with joy and success, we come to prostrate ourselves before You to express our gratitude for Your abundant grace and blessings. You have guided our steps, given us strength when we were weak, encouraged us when we doubted, and strengthened us when we were about to give up. All our hard work, prayers, and efforts have been accompanied by Your unfailing divine providence, so that we may enjoy the fruits of our labors today. We realize, O Father, that this success is not merely the result of our human efforts, but a tangible sign of Your ever-present love and faithfulness. In this joy, keep us from arrogance and pride, so that we may remain humble before You and sincerely share this joy with others. Make this success not only a source of glory for ourselves, but also a means to build true brotherhood, expand our ministry, and draw us closer to You, the Giver of life. In this joy, we also remember our brothers and sisters who are still struggling in difficulties. May this success encourage us to reach out, lighten their burdens, and bring comfort to them. May the Holy Spirit always fill our hearts with love, wisdom, and peace, so that in every success and joy, Your name alone will be glorified, now and forever. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Birthday Prayer",
        text: `Almighty and loving Father God, today I come before You with a heart full of gratitude because You have given me the gift of life until now. Thank you, Father, for the years I have gone through, for the joys and sorrows, for successes and failures, for health and weakness, because all of them have been the path of Your grace that leads me closer to You. On this birthday, I dedicate my entire life into the hands of Your holy providence. Strengthen my faith so that I will be more faithful in following Christ Your Son, guide my steps with the light of Your Holy Spirit so that every word, thought and deed I always please You. Bestow Your grace and blessings on my family, my friends, and all the people You have presented in my life's journey, so that we can strengthen each other in faith, help each other in love, and together testify to Your goodness. O Father, on this grateful day, I ask that my new age will be filled with wisdom, patience, humility, and courage to be a witness to Your Gospel in the world. Don't let me be far from Your love, but make my life a fragrant offering before You, so that in the end I can be united with You in eternal happiness. For the sake of Christ, our Lord and Intercessor. Amen. `,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer of Humility",
        text: `God the most merciful and most high Father, before You we prostrate ourselves with hearts full of longing for Your endless love; We ask for the gift of true humility so that our whole life will become more like Christ, Your Son, who was obedient to the point of death on the cross. Teach us not to seek praise and glory for ourselves, but to be willing to abandon arrogance, accept weaknesses, and admit all our limitations before You. Make us loyal servants, who are able to accept insults without replying, able to accept misunderstandings without hating, able to love even if we respond with hatred, and able to give without expecting anything in return other than Your pure love. Loving Father, guide us to always see each other as brothers, not enemies; as Your image worthy of our respect, not a tool for our own interests. Plant in our hearts the desire to serve and not be served, to build up not tear down, to strengthen not weaken, and to comfort not hurt. May Christ's humility be our example in speaking and acting, so that we are able to say with the Apostle Paul: it is no longer I who live, but Christ who lives in me. Bless us with the grace of Your Holy Spirit so that our humility does not stop at words, but is manifested in daily actions: in the family, in the midst of work, in the midst of the Church, and in the midst of a world that is thirsty for true love. Hopefully with humility, we will get closer to You, more faithfully follow the path of Christ's cross, and finally share in the glory of His resurrection. For the sake of Christ, our Lord and Intercessor. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer of Wisdom",
        text: `Almighty and loving Father God, source of all light and true wisdom, at this moment we come before You with hearts longing for Your guidance. You have instilled in us the desire to seek the truth and the ability to distinguish good from evil, yet we often fall into weakness and confusion. So, O Father, pour out on us Your Holy Spirit, the Spirit of understanding and counsel, the Spirit of power and knowledge, so that we are enabled to see everything with the eyes of faith and weigh all decisions with a clean heart. Don't let us be deceived by pride, lust, or self-interest, but guide us to always seek Your holy will in every matter of life. Give us the courage to speak the truth even though we have to face challenges, give us the humility to listen attentively to the voices of our neighbors, and give us the patience to accept everything that does not go according to our plans, because You are the one who knows the best way for our lives. May Your wisdom guide us in our words, actions, and choices every day, so that our lives become a reflection of Your love and truth, bringing peace to others, and bringing glory to Your holy name, now and throughout all time. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer of Patience",
        text: `God the Father, merciful and full of steadfast love, when our hearts are shaken by trials, difficulties and human weaknesses, we come before Your presence humbly asking for the gift of true patience; teach us to endure all things with calm and hope, as Christ Your Son endured the suffering of the cross with complete obedience to the end, and lead us not to be easily shaken by feelings of anger, disappointment, or despair, but to be increasingly firm in faith, full of hope, and rooted in love; May the patience that You instill in our hearts become a source of peace for ourselves, comfort for others, and a testimony of life that glorifies Your name; pour out Your Holy Spirit so that we are able to accept every weakness, difference and imperfection with an open heart, and wait for Your time with full trust; May at every step we learn to surrender ourselves completely to Your will, with the belief that Your providence is always more beautiful than any of our own plans; make our patience a path to humility, sincere forgiveness, and endless love, so that our lives will always be an acceptable offering before You; all this we ask for the sake of Christ, our Lord and Mediator. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer of a Strong Will",
        text: `Almighty and loving Father God, in our human weaknesses and limitations, You are always present as a source of strength and life support; We come to You humbly and ask for the gift of a strong will, so that in the midst of all the temptations, challenges and difficulties in life, we will not be easily shaken, will not fall into weakness, but will remain steadfast in holding on to Your living word and Your eternal promise of salvation. We are aware that our will is often fragile, often inclined to momentary pleasures, often tempted to avoid the cross, and not infrequently falls into spiritual lethargy; Therefore, O Father, renew our hearts with Your Holy Spirit, rekindle the fire of love and steadfastness of faith, so that we are able to reject evil, defeat laziness, subdue lust, and direct all the power of our soul and body only to You. May You unite our weak will with the will of Christ Your Son, who in His obedience until his death on the cross has shown us the way of true obedience; Thus, every step we take, no matter how small, becomes part of Your glorious work of salvation. O Lord, give us the strength to remain faithful in prayer, diligent in work, steadfast in suffering, humble in success, and full of love in serving others, so that our will which is strengthened by Your grace becomes a means of glorifying Your name and bringing Your kingdom to life in this world. For the sake of Christ, our Lord and Intercessor, now and for all time. Amen.`,
        author: "@zeapplefjx_dika"
    },
    {
        title: "Prayer of Responsibility",
        text: `Almighty and almighty Father God, to You we come with hearts full of gratitude and humility, for You are the source of all life and the goal of all our works; You entrust us with great responsibilities in this life, whether in the family, at work, in society, and in Your holy Church; We ask for the grace of wisdom so that we can understand Your will, the grace of loyalty so that we have the courage to carry out what You have entrusted us with, and the grace of perseverance so that we don't give up in the face of difficulties. O Father, You know our weaknesses, we are often careless, give up easily, and are even tempted to ignore our duties and obligations; but with full faith we believe that Your grace is sufficient for us, and in the power of Your Holy Spirit, we are enabled to remain faithful. So at this moment, we surrender all our responsibilities into the hands of Your loving providence: may every decision we make be filled with heavenly wisdom, every work we do will be an acceptable offering to You, and every relationship we live will be filled with the love of Christ. Don't let us only seek our own benefits, but teach us to always prioritize the common good, serve sincerely, and maintain the integrity of the creation that you have entrusted to us. We also ask, O Lord, that You protect everyone who takes part in tasks with us, so that in one faith and one love we can glorify Your name through every work, both big and small. In the end, may the responsibilities we undertake not only become human obligations, but rather a path of holiness that leads us closer to You, until we are united with You in eternal life. For the sake of Christ, our Lord and Intercessor. Amen.`,
        author: "@zeapplefjx_dika"
    },
];

const doaContent = document.getElementById("doa-content");
const doaPagination = document.getElementById("doa-pagination");
let currentDoa = 1;

function renderDoa(page) {
    const doa = doaList[page - 1];

    doaContent.innerHTML = `
      <h3>${doa.title}</h3>
      <p class="doa__text" id="doa-text">${doa.text}</p>
      <p class="doa__author">IG:${doa.author}</p>
      <span class="doa__readmore" id="doa-readmore">Read More</span>
    `;

    const readMoreBtn = document.getElementById("doa-readmore");
    const doaText = document.getElementById("doa-text");

    // Awalnya dipendekkan dengan CSS
    doaText.classList.remove("expanded");

    readMoreBtn.addEventListener("click", () => {
        doaText.classList.toggle("expanded");
        readMoreBtn.textContent = doaText.classList.contains("expanded")
            ? "Read Less"
            : "Read More";
    });
}

// Smart Pagination
function renderPagination() {
    doaPagination.innerHTML = "";
    const total = doaList.length;
    const maxVisible = 5;
    let start = Math.max(1, currentDoa - 2);
    let end = Math.min(total, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
        start = Math.max(1, end - maxVisible + 1);
    }

    if (start > 1) {
        addPageButton(1);
        if (start > 2) {
            addDots();
        }
    }

    for (let i = start; i <= end; i++) {
        addPageButton(i);
    }

    if (end < total) {
        if (end < total - 1) {
            addDots();
        }
        addPageButton(total);
    }
}

function addPageButton(i) {
    const btn = document.createElement("span");
    btn.textContent = i;
    btn.classList.add("doa__page");
    if (i === currentDoa) btn.classList.add("active");
    btn.addEventListener("click", () => {
        currentDoa = i;
        renderDoa(currentDoa);
        renderPagination();
    });
    doaPagination.appendChild(btn);
}

function addDots() {
    const span = document.createElement("span");
    span.textContent = "...";
    span.classList.add("doa__page");
    span.style.cursor = "default";
    doaPagination.appendChild(span);
}

// Inisialisasi
renderDoa(currentDoa);
renderPagination();

/*===== JOURNAL FEATURE (CRUD + localStorage + Pagination + ReadMore) =====*/
const journalForm = document.getElementById("journal-form");
const journalTitle = document.getElementById("journal-title");
const journalContent = document.getElementById("journal-content");
const journalList = document.getElementById("journal-list");

let journals = JSON.parse(localStorage.getItem("journals")) || [];
let editIndex = null;
let currentPage = 1;
const perPage = 3;

// Render daftar journal
function renderJournals(page = 1) {
    journalList.innerHTML = "";

    if (journals.length === 0) {
        journalList.innerHTML = `<p style="text-align:center; color:#666;">No entries yet. Start writing your journal ✍️</p>`;
        return;
    }

    const start = (page - 1) * perPage;
    const end = start + perPage;
    const paginated = journals.slice(start, end);

    paginated.forEach((j, index) => {
        const div = document.createElement("div");
        div.className = "journal__item";
        div.innerHTML = `
      <h3>${j.title}</h3>
      <p class="journal__text" id="journal-text-${start + index}">${j.content}</p>
      <p style="font-size:0.8rem; color:#888;">${j.date}</p>
      <div class="journal__actions">
        <button class="journal__btn edit" onclick="editJournal(${start + index})">Edit</button>
        <button class="journal__btn delete" onclick="deleteJournal(${start + index})">Delete</button>
      </div>
      <span class="journal__readmore" id="journal-readmore-${start + index}">Read More</span>
    `;
        journalList.appendChild(div);

        // tombol Read More
        const readMoreBtn = document.getElementById(`journal-readmore-${start + index}`);
        const textEl = document.getElementById(`journal-text-${start + index}`);
        textEl.classList.remove("expanded");

        readMoreBtn.addEventListener("click", () => {
            textEl.classList.toggle("expanded");
            readMoreBtn.textContent = textEl.classList.contains("expanded") ? "Read Less" : "Read More";
        });

        // jika teks pendek → sembunyikan tombol
        if (j.content.length < 200) {
            readMoreBtn.style.display = "none";
        }
    });

    renderJournalPagination();
}

// Pagination
function renderJournalPagination() {
    let pagination = document.querySelector(".journal__pagination");
    if (!pagination) {
        pagination = document.createElement("div");
        pagination.className = "journal__pagination";
        journalList.after(pagination);
    }
    pagination.innerHTML = "";

    const totalPages = Math.ceil(journals.length / perPage);
    if (totalPages <= 1) return;

    const maxVisible = 5;
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
        start = Math.max(1, end - maxVisible + 1);
    }

    if (start > 1) {
        addJournalPageBtn(1, pagination);
        if (start > 2) addJournalDots(pagination);
    }

    for (let i = start; i <= end; i++) {
        addJournalPageBtn(i, pagination);
    }

    if (end < totalPages) {
        if (end < totalPages - 1) addJournalDots(pagination);
        addJournalPageBtn(totalPages, pagination);
    }
}

function addJournalPageBtn(num, container) {
    const btn = document.createElement("span");
    btn.textContent = num;
    btn.classList.add("journal__page");
    if (num === currentPage) btn.classList.add("active");
    btn.addEventListener("click", () => {
        currentPage = num;
        renderJournals(currentPage);
    });
    container.appendChild(btn);
}

function addJournalDots(container) {
    const span = document.createElement("span");
    span.textContent = "...";
    span.classList.add("journal__page");
    span.style.cursor = "default";
    container.appendChild(span);
}

// Simpan ke localStorage
function saveJournals() {
    localStorage.setItem("journals", JSON.stringify(journals));
}

// Tambah / Update journal
journalForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = journalTitle.value.trim();
    const content = journalContent.value.trim();
    if (!title || !content) return;

    const entry = {
        title,
        content,
        date: new Date().toLocaleString()
    };

    if (editIndex !== null) {
        journals[editIndex] = entry;
        editIndex = null;
    } else {
        journals.unshift(entry);
    }

    saveJournals();
    currentPage = 1; // kembali ke halaman 1 setelah tambah
    renderJournals(currentPage);
    journalForm.reset();
});

// Edit journal
window.editJournal = (index) => {
    const j = journals[index];
    journalTitle.value = j.title;
    journalContent.value = j.content;
    editIndex = index;
    window.scrollTo({ top: document.getElementById("journal").offsetTop - 50, behavior: "smooth" });
};

// Hapus journal
// ===== DELETE dengan Modal =====
let deleteIndex = null;

window.deleteJournal = (index) => {
    deleteIndex = index;
    document.getElementById("journal-modal").style.display = "block";
};

// Ambil elemen modal
const journalModal = document.getElementById("journal-modal");
const journalModalClose = document.getElementById("journal-modal-close");
const journalCancelBtn = document.getElementById("journal-cancel-btn");
const journalConfirmBtn = document.getElementById("journal-confirm-btn");

// Tutup modal
function closeJournalModal() {
    journalModal.style.display = "none";
    deleteIndex = null;
}

journalModalClose.addEventListener("click", closeJournalModal);
journalCancelBtn.addEventListener("click", closeJournalModal);
window.addEventListener("click", (e) => {
    if (e.target === journalModal) closeJournalModal();
});

// Konfirmasi hapus
journalConfirmBtn.addEventListener("click", () => {
    if (deleteIndex !== null) {
        journals.splice(deleteIndex, 1);
        saveJournals();
        if ((currentPage - 1) * perPage >= journals.length) {
            currentPage = Math.max(1, currentPage - 1);
        }
        renderJournals(currentPage);
        closeJournalModal();
    }
});

// Init
renderJournals(currentPage);