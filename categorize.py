import json

with open('oxford3000.json', 'r', encoding='utf-8') as f:
    words = json.load(f)

# Group words into themes by keywords
theme_keywords = {
    'family': 'mother,father,dad,parent,brother,sister,daughter,son,aunt,uncle,cousin,baby,child,family,husband,wife,grandparent,grandmother,grandfather,marry,wedding,born,birth,grow,adult,teenager,kid,childhood,generation,relative,nephew,niece',
    'school': 'school,teacher,student,class,classroom,learn,study,education,university,college,exam,test,lesson,course,degree,homework,subject,grade,teach,pupil,academic,lecture,professor,graduate,knowledge,library,research,training,skill,curriculum,scholarship,certificate,discipline,instruction',
    'food': 'food,eat,cook,meal,breakfast,lunch,dinner,bread,rice,meat,chicken,egg,cheese,butter,sugar,salt,fruit,apple,banana,orange,vegetable,carrot,potato,tomato,cake,chocolate,coffee,tea,drink,beer,wine,juice,hungry,taste,delicious,recipe,restaurant,menu,dish,dessert,snack,soup,sauce,cream,diet,pizza,sandwich,pie,cereal,bean,onion,pepper,mushroom,lemon,cherry,strawberry,grape,peach,pear,milk,flour,honey,spice,sweet,bitter,sour',
    'animals': 'animal,dog,cat,bird,fish,horse,cow,elephant,chicken,rabbit,bear,lion,tiger,monkey,snake,spider,mouse,duck,sheep,pig,insect,pet,wild,zoo,bee,butterfly,wolf,whale,dolphin,shark,deer,fox,frog,creature',
    'body': 'body,head,face,eye,ear,nose,mouth,hand,arm,leg,foot,finger,hair,neck,shoulder,chest,stomach,knee,tooth,brain,heart,skin,bone,blood,back,lip,tongue,toe,nail,muscle,wrist,ankle,elbow,jaw,throat,forehead,cheek,chin,palm,heel,rib',
    'house': 'house,home,room,bedroom,bathroom,kitchen,door,window,floor,wall,roof,garden,furniture,table,chair,desk,bed,sofa,lamp,mirror,stairs,apartment,flat,building,garage,fence,ceiling,carpet,curtain,shelf,drawer,cupboard,oven,fridge,sink,blanket,pillow,towel,shower,bath',
    'city': 'city,town,village,street,road,bridge,park,shop,store,market,bank,hotel,hospital,church,station,airport,office,factory,museum,theatre,cinema,restaurant,cafe,bar,centre,square,corner,area,block,neighbourhood,suburb,downtown,traffic,crowd,public,urban,tower,monument,fountain,statue',
    'nature': 'nature,tree,flower,plant,forest,mountain,river,lake,sea,ocean,beach,island,hill,rock,stone,sand,grass,leaf,land,field,valley,earth,sky,star,moon,sun,cloud,wood,soil,desert,jungle,coast,cliff,stream,cave,wave,landscape,waterfall,bay,harbour,shore,peak,canyon',
    'weather': 'weather,rain,snow,wind,storm,cold,hot,warm,cool,temperature,degree,freeze,ice,fog,dry,wet,climate,season,spring,summer,autumn,winter,flood,thunder,lightning,sunshine,forecast,humid,breeze',
    'travel': 'travel,trip,journey,holiday,vacation,tourist,tour,visit,flight,passport,ticket,luggage,suitcase,map,guide,abroad,destination,explore,camp,hike,cruise,resort,souvenir,backpack,excursion,accommodation',
    'work': 'work,job,career,company,business,boss,manager,employee,colleague,meeting,interview,salary,profession,professional,earn,employ,hire,retire,resign,promote,experience,apply,application,position,project,task,client,industry,trade,staff,team,contract,department,agency,recruit,occupation',
    'shopping': 'buy,sell,pay,price,cost,cheap,expensive,discount,sale,product,brand,receipt,cash,credit,spend,afford,bargain,deal,offer,purchase,refund,exchange,quality,value,item,goods,delivery,order,customer',
    'sports': 'sport,game,win,lose,score,match,race,run,swim,kick,throw,catch,jump,climb,ball,goal,player,coach,train,exercise,fitness,gym,champion,compete,competition,athlete,medal,tournament,football,tennis,basketball,golf,ski,cycle,bicycle,bike',
    'health': 'health,healthy,ill,sick,disease,medicine,doctor,nurse,hospital,pain,hurt,injury,cure,treat,treatment,drug,pill,diet,surgery,patient,symptom,fever,cough,headache,allergy,virus,infection,emergency,ambulance,dentist,vitamin,recover,prevent,examine,therapy,mental,physical,disabled,disability,pregnant,operation',
    'technology': 'technology,computer,phone,internet,online,digital,software,program,screen,data,device,machine,system,website,network,app,email,download,upload,click,search,file,database,code,robot,electronic,battery,cable,keyboard,print,camera,video,record,signal,connect,wireless,smart,virtual,artificial',
    'emotions': 'happy,sad,angry,afraid,scared,nervous,worried,excited,surprised,bored,tired,lonely,proud,jealous,guilty,shame,confident,anxious,depressed,frustrated,satisfied,relieved,disappointed,embarrassed,confused,curious,grateful,hopeful,calm,panic,mood,emotion,feeling,cry,laugh,smile,fear,joy,love,hate,passion,sympathy,pity,cheerful,miserable,furious,terrified,delighted,amazed,amazing,annoyed,annoying',
    'time': 'time,day,week,month,year,hour,minute,second,morning,afternoon,evening,night,today,tomorrow,yesterday,early,late,soon,already,still,yet,ever,never,always,sometimes,often,usually,recently,ago,before,after,during,while,since,until,moment,period,century,decade,calendar,schedule,deadline,delay,daily,weekly,monthly,annual,meanwhile,eventually,gradually,immediately,suddenly,forever,nowadays',
    'clothes': 'clothes,wear,dress,shirt,skirt,coat,jacket,shoe,boot,hat,uniform,suit,tie,jeans,shorts,sock,glove,scarf,belt,pocket,button,cotton,wool,silk,leather,fashion,style,fit,size,loose,tight,pattern,design,clothing,fabric,sleeve,collar',
    'music': 'music,song,sing,dance,instrument,guitar,piano,drum,band,concert,perform,performance,melody,rhythm,note,sound,voice,listen,hear,noise,loud,quiet,album,artist,musician,orchestra,festival,opera,lyric,tune,beat,classical,pop,rock,jazz,dancer,dancing',
    'crime': 'crime,criminal,steal,rob,murder,kill,prison,jail,police,court,judge,law,lawyer,arrest,guilty,innocent,punishment,sentence,evidence,witness,victim,suspect,investigate,detective,violence,gun,knife,attack,threat,danger,dangerous,security,safe,protect,defend,illegal,legal,fine,penalty,thief,fraud',
    'science': 'science,scientist,experiment,discover,theory,laboratory,chemical,physics,biology,mathematics,calculate,measure,prove,analyse,analysis,result,conclusion,energy,power,force,pressure,gravity,atom,cell,species,evolution,carbon,oxygen,nuclear,electric,reaction,formula,research,method,hypothesis,observation,molecule',
    'money': 'money,bank,account,loan,debt,tax,income,profit,loss,budget,coin,wealth,rich,poor,economy,economic,financial,currency,rate,interest,insurance,pension,fee,charge,bill,fund,capital,stock,investment,invest,wage,recession,inflation',
    'communication': 'say,tell,talk,speak,ask,answer,discuss,explain,describe,suggest,agree,disagree,argue,complain,apologize,promise,refuse,warn,advise,recommend,mention,announce,inform,report,express,communicate,conversation,discussion,debate,argument,opinion,statement,message,letter,write,read,language,word,grammar,vocabulary,translate,interview,publish,declare,deny,confirm,admit,claim,insist,persuade',
    'appearance': 'look,appear,beautiful,ugly,tall,short,thin,fat,big,small,large,young,old,dark,light,blonde,fair,attractive,handsome,pretty,cute,shape,weight,height,figure,feature,impression,pale,slim,broad,narrow,deep,flat,round,sharp,smooth,rough,soft,hard,thick,heavy',
    'transport': 'car,bus,train,plane,boat,ship,taxi,truck,van,drive,ride,fly,sail,passenger,driver,pilot,engine,fuel,petrol,wheel,tire,seat,road,highway,station,port,speed,fast,slow,crash,accident,vehicle,motor,transport,transportation',
    'environment': 'environment,pollution,recycle,waste,resource,sustainable,conservation,planet,global,warming,wildlife,extinct,organic,plastic,eco,green,renewable,fossil,ecosystem,impact,awareness,emission,carbon,protect',
    'media': 'news,newspaper,magazine,article,journalist,editor,broadcast,radio,television,channel,program,show,film,movie,documentary,series,episode,scene,actor,actress,director,audience,viewer,reader,press,headline,advertisement,commercial,social,blog,post,website,stream,content,subscribe,publish,publication',
    'relationships': 'friend,friendship,boyfriend,girlfriend,partner,couple,relationship,date,marriage,divorce,single,alone,together,trust,respect,support,care,share,forgive,fight,separate,miss,belong,depend,commit,loyal,honest,romantic,anniversary,engage',
}

# Process
categorized = {k: [] for k in theme_keywords}
used_words = set()

for w in words:
    word_lower = w['word'].lower().strip()
    for cat, kw_str in theme_keywords.items():
        kw_list = [k.strip() for k in kw_str.split(',')]
        if word_lower in kw_list:
            categorized[cat].append(w)
            used_words.add(word_lower)
            break

uncategorized = [w for w in words if w['word'].lower().strip() not in used_words]

total_cat = 0
for cat, wlist in sorted(categorized.items(), key=lambda x: -len(x[1])):
    print(f'{cat}: {len(wlist)} words')
    total_cat += len(wlist)

print(f'\nCategorized: {total_cat}')
print(f'Uncategorized: {len(uncategorized)}')

# Save categorized for use
output = {}
for cat, wlist in categorized.items():
    if wlist:
        output[cat] = [w['word'] for w in wlist]

# Add uncategorized as 'general'
output['general'] = [w['word'] for w in uncategorized]

with open('word_categories.json', 'w', encoding='utf-8') as f:
    json.dump(output, f, ensure_ascii=False, indent=2)
print('\nSaved word_categories.json')
print(f'Sample uncategorized: {[w["word"] for w in uncategorized[:20]]}')
