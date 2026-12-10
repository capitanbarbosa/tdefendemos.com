const styles = `

*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:20px}
.portada{margin:0;color:#122e3c;background:#fcfcf9;font:17px/1.55 'Source Sans 3','Helvetica Neue',Arial,sans-serif}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:5px}
a:focus-visible,summary:focus-visible,button:focus-visible{outline:3px solid #b77c27;outline-offset:4px}
h1,h2,h3,p{margin:0}
h1,h2,h3{font-family:'Baskervville',Georgia,serif;font-weight:400;line-height:1.07}
h1{font-size:clamp(46px,5.1vw,82px);letter-spacing:-.052em}
h2{font-size:clamp(34px,3.4vw,54px);letter-spacing:-.04em}
h3{font-size:29px;letter-spacing:-.025em}
em{color:#82602f;font-weight:400}
.wrap{width:min(1240px,90%);margin:auto}
.head,.nav,.brand,.actions{display:flex;align-items:center}
.head{justify-content:space-between;padding:17px 0;gap:20px}
.brand{gap:12px;text-decoration:none;font:bold 21px Georgia;letter-spacing:.01em}
.brand img{width:38px;height:50px;object-fit:contain}
.nav,.actions{gap:24px;flex-wrap:wrap}
.nav a{text-decoration:none;font-size:15px}
.nav a:hover,.text:hover{text-decoration:underline}
.btn{display:inline-block;background:#163742;color:white;border:1px solid #163742;padding:12px 20px;border-radius:3px;text-decoration:none;font-weight:600;font-size:15px}
.btn:hover{background:#285361}
.text{font-weight:600;font-size:15px}
.hero{background:#f3f2ea;border-block:1px solid #d9ded5;overflow:hidden}
.split{display:grid;grid-template-columns:1fr 1fr;gap:4%;align-items:center}
.lead{padding:64px 0}
.ey{font:600 13px/1.45 Arial,sans-serif;text-transform:uppercase;letter-spacing:.14em;color:#496466;margin-bottom:20px}
.lead p:not(.ey){max-width:49ch;margin:23px 0 27px;color:#455a60}
.art{background:#d5ded4;position:relative;align-self:center;min-height:340px;aspect-ratio:1.45;overflow:hidden;border-radius:190px 190px 3px 3px;border-bottom:4px solid #a88951}
.art:before,.art:after{content:'';position:absolute;border:1px solid #aebcae;border-radius:50%;width:82%;height:170%;left:8%;top:7%}
.art:after{width:62%;left:18%;top:18%}
.art img{position:absolute;width:100%;bottom:0;z-index:1}
.section{padding:62px 0}
.intro{margin:12px 0 26px;color:#4b6064}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{padding:24px;border:1px solid #cad3cf;border-top:3px solid #ad905d;border-radius:3px;background:white}
.card h3{margin-bottom:12px}
.card p,.copy p{color:#455a60}
.card a{display:inline-block;margin-top:17px}
.others{margin-top:24px;border-block:1px solid #ced7d1;padding:15px 0}
.others a{display:inline-block;margin:7px 18px 0 0}
summary{cursor:pointer;font-weight:600}
.dark{background:#163742;color:#fff}
.dark .ey{color:#e2c695}
.dark a{color:white}
.feature{display:grid;grid-template-columns:1fr 1fr;gap:9%;align-items:center}
.feature p:not(.ey){margin:14px 0;color:#d3e1df}
.book{border-left:3px solid #c8ad79;padding:16px 24px}
.foot{border-top:1px solid #d0d9d5;padding:30px 0 20px;font-size:14px}
.contactlinks{display:flex;flex-wrap:wrap;gap:16px;margin:20px 0}
.note{color:#59696d;font-size:13px}
.penhero{padding:48px 0;background:#153744;color:white}
.penhero .ey{color:#dfc798}
.penhero p:not(.ey){color:#e0e6e3;max-width:62ch;margin-top:18px}
.penhero .wrap{position:relative}
.penhero h1{max-width:16ch}
.crumb{display:inline-block;color:#dce6e4;font-size:14px;margin-bottom:25px}
.paths{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.paths .card{padding:30px}
.paths ul{padding-left:22px}
.faq{max-width:900px}
.faq h2{margin-bottom:20px}
.faq details{border-top:1px solid #bccbc5;padding:16px 0}
.faq p{padding:10px 20px 4px 0}
.light{background:#ecf0e9}
.skip{position:absolute;left:-9999px}
.skip:focus{left:10px;top:10px;background:white;padding:10px;z-index:5}
[hidden]{display:none!important}

@media(max-width:800px){.split,.feature{grid-template-columns:1fr}
.lead{padding:40px 0 24px}
.art{min-height:0;aspect-ratio:2.45;width:min(100%,550px);justify-self:center}
.cards{grid-template-columns:1fr}
.section{padding:40px 0}
.book{margin-top:20px}
.nav{gap:14px}
.head{flex-wrap:wrap}
.brand{font-size:18px}
.paths{grid-template-columns:1fr}
.actions{gap:16px}
}

@media(max-width:520px){.head{gap:8px;padding:10px 0}
.nav{width:100%;justify-content:space-between}
.nav .btn{background:none;color:#163742;border:none;padding:0}
.brand img{height:36px;width:29px}
.ey{font-size:12px}
.art{margin-top:10px}
.actions{align-items:flex-start}
.paths .card{padding:22px}
}

@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}
}

.city img{width:100%;display:block;border-bottom:4px solid #a88951}
.city{margin:26px 0}
.team-banner{margin:0;background:linear-gradient(110deg,#edf0e9,#fff 52%,#edf0e9);border-bottom:1px solid #cad3cf;padding:20px 4% 0}
.team-banner img{display:block;width:min(100%,940px);height:auto;margin:auto}
@media(max-width:800px){.city{grid-row:1;margin:20px 0 0}
.lead{padding-top:24px}
.team-banner{padding-top:14px}
}

.hero .split{width:min(1440px,100%);grid-template-columns:minmax(0,0.85fr) minmax(0,1.15fr);gap:0}
.hero .lead{padding:clamp(24px,5vw,82px)}
.hero .city{margin:0;align-self:center;position:relative}
.hero .city img{height:auto;width:100%;display:block;border:0}
.city figcaption{padding:7px 12px;background:#eef1e9;color:#364d52;font-size:12px;line-height:1.45}
.city figcaption a{ text-underline-offset:2px}
@media(max-width:800px){.hero .split{grid-template-columns:1fr}
.hero .city{width:100%;grid-row:1}
.hero .lead{padding:32px 5%}
}


.head .brand img{width:66px;height:86px}
.head{position:relative;flex-wrap:nowrap}

.site-menu{position:relative;z-index:4}
.site-menu summary{width:48px;height:48px;display:grid;place-items:center;list-style:none;border:1px solid #c2cec9;border-radius:3px}
.site-menu summary::-webkit-details-marker{display:none}
.bars{width:23px;height:16px;border-block:2px solid currentColor;display:grid;align-items:center}
.bars:after{content:"";height:2px;background:currentColor}
.site-menu nav{position:absolute;right:0;top:calc(100% + 8px);min-width:215px;padding:8px;background:#fff;border:1px solid #c2cec9;box-shadow:0 12px 24px #112e3920}
.site-menu nav a{display:block;padding:9px 14px;text-decoration:none}
.site-menu nav a:hover,.site-menu nav a:focus-visible{background:#eef2ee}

.directory{margin-top:44px;padding-top:32px;border-top:1px solid #c9d1c9}
.directory h2{font-size:32px;margin-bottom:22px}
.tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.tile{aspect-ratio:1;display:flex;flex-direction:column;justify-content:center;gap:12px;background:#f1f3ef;border:1px solid #d5ddd5;border-radius:3px;padding:clamp(12px,1.3vw,22px);text-decoration:none}
.tile:hover,.tile:focus-visible{background:#e4ebe5;border-color:#a18b60}
.tile h3{font-size:clamp(20px,1.55vw,25px);line-height:1.08;overflow-wrap:break-word}
.tile p{font-size:15px;line-height:1.35;color:#495f61}
.firm-sign{display:flex;align-items:center;gap:14px;margin-bottom:20px}
.firm-sign .ey{margin:0}
.practice h1,.practice p{margin-block:22px}

@media(max-width:1080px){.tiles{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@media(max-width:800px){.tiles{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(max-width:620px){.tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.tile{padding:12px;gap:7px}
.tile h3{font-size:20px}
.tile p{font-size:14px}
.head .brand img{width:49px;height:65px}
}
@media(max-width:355px){.tiles{grid-template-columns:1fr}
.tile{max-width:240px;width:100%;justify-self:center}
}


.paths ul{list-style:disc}
.portada img{max-width:100%}

`;
export default styles;
