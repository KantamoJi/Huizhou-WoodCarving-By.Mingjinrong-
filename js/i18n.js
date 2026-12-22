/* HZ multilingual layer: Chinese / Thai / English.
   Text is translated locally from this dictionary; no external translation API is required. */
(function () {
  var LANGS = ['zh', 'th', 'en'];
  var dict = {
    '徽州木雕': ['徽州木雕','งานแกะสลักไม้ฮุยโจว','Huizhou Woodcarving'],
    '首页': ['首页','หน้าหลัก','Home'], '历史文化': ['历史文化','ประวัติศาสตร์','History'],
    '工艺技法': ['工艺技法','เทคนิคงานช่าง','Techniques'], '图案寓意': ['图案寓意','นัยลวดลาย','Symbolism'],
    '传承应用': ['传承应用','มรดกตกทอด','Heritage'], '鉴赏互动': ['鉴赏互动','นิทรรศการ','Explore'],
    '首页总览与导览': ['首页总览与导览','ภาพรวมและการนำชม','Overview & Guide'], '历史沿革': ['历史沿革','พัฒนาการทางประวัติศาสตร์','History'],
    '地域文化': ['地域文化','วัฒนธรรมท้องถิ่น','Regional Culture'], '艺术地位与非遗': ['艺术地位与非遗','คุณค่าทางศิลปะและมรดกภูมิปัญญา','Artistic Status & Intangible Heritage'],
    '材料与工具': ['材料与工具','วัสดุและเครื่องมือ','Materials & Tools'], '工序流程': ['工序流程','ขั้นตอนการทำงาน','Process'],
    '雕刻技法': ['雕刻技法','เทคนิคการแกะสลัก','Carving Techniques'], '题材纹样': ['题材纹样','หัวข้อและลวดลาย','Themes & Motifs'],
    '吉祥寓意': ['吉祥寓意','ความหมายมงคล','Auspicious Meanings'], '典故出处': ['典故出处','ที่มาและเรื่องราว','Stories & Sources'],
    '建筑构件实例': ['建筑构件实例','ตัวอย่างองค์ประกอบสถาปัตยกรรม','Architectural Elements'], '保护与传承': ['保护与传承','การอนุรักษ์และสืบทอด','Preservation & Heritage'],
    '当代创新': ['当代创新','นวัตกรรมร่วมสมัย','Modern Creative'], '精品鉴赏库': ['精品鉴赏库','คลังผลงาน','Digital Gallery'],
    '交互体验': ['交互体验','ประสบการณ์แบบโต้ตอบ','Interactive Experience'],
    '进入展览': ['进入展览','เข้าสู่นิทรรศการ','Enter Exhibition'], '下一展厅 首页总览': ['下一展厅 首页总览','กลับสู่หน้าหลัก','Back to Overview'],
    '重新进入展览': ['重新进入展览','เข้าสู่นิทรรศการอีกครั้ง','Re-enter Exhibition'], '提交': ['提交','ส่งคำตอบ','Submit'],
    '全部': ['全部','ทั้งหมด','All'], '花鸟': ['花鸟','ดอกไม้และนก','Flowers & Birds'], '人物': ['人物','บุคคล','People'],
    '瑞兽': ['瑞兽','สัตว์มงคล','Auspicious Beasts'], '建筑构件': ['建筑构件','องค์ประกอบอาคาร','Architectural Elements'],
    '换你来看！': ['换你来看！','ถึงตาคุณสังเกตแล้ว!','Your Turn to Explore!'],
    '点一点，选一选：成为展厅里的观察者。': ['点一点，选一选：成为展厅里的观察者。','ลองแตะและเลือก เพื่อเป็นผู้สังเกตการณ์ในนิทรรศการ','Tap and choose to become an exhibition observer.'],
    '01 / 主体': ['01 / 主体','01 / หัวข้อหลัก','01 / Main Subject'], '画面中的主体是什么？': ['画面中的主体是什么？','สิ่งใดคือจุดเด่นหลักในภาพ?','What is the main subject in the image?'],
    '请观察木雕，写出最主要的形象。': ['请观察木雕，写出最主要的形象。','สังเกตงานแกะสลักไม้ แล้วเขียนรูปร่างหลักที่เห็น','Observe the woodcarving and write down its main figure.'],
    '02 / 层次': ['02 / 层次','02 / มิติ','02 / Layers'], '木雕如何表现层次感？': ['木雕如何表现层次感？','งานแกะสลักไม้แสดงมิติความลึกอย่างไร?','How does the woodcarving create a sense of depth?'],
    '观察图案的前后关系与立体效果。': ['观察图案的前后关系与立体效果。','สังเกตความสัมพันธ์ของลวดลายด้านหน้าและด้านหลัง รวมถึงมิติสามมิติ','Observe the front-to-back arrangement and three-dimensional effect.'],
    '03 / 细节': ['03 / 细节','03 / รายละเอียด','03 / Details'], '哪些细节体现雕刻技艺？': ['哪些细节体现雕刻技艺？','รายละเอียดใดสะท้อนฝีมือการแกะสลัก?','Which details demonstrate the carving technique?'],
    '观察凤凰的羽毛与周围花纹。': ['观察凤凰的羽毛与周围花纹。','สังเกตขนของฟีนิกซ์และลวดลายโดยรอบ','Observe the phoenix feathers and surrounding patterns.'],
    '下一次看到老房子，记得抬头。': ['下一次看到老房子，记得抬头。','ครั้งหน้าที่เห็นบ้านเก่า อย่าลืมเงยหน้ามองรายละเอียด','Next time you see an old house, remember to look up.'],
    '本网站由明金荣制作': ['本网站由明金荣制作','เว็บไซต์นี้จัดทำโดย หมิงจินหรง','Website created by Ming Jinrong'],
    '从一刀一凿开始，走进徽州传统木雕': ['从一刀一凿开始，走进徽州传统木雕','เริ่มจากรอยสิ่วและค้อน ก้าวเข้าสู่โลกของงานแกะสลักไม้传统แห่งฮุยโจว','Begin with each chisel stroke and enter the world of traditional Huizhou woodcarving'],
    '的历史、工艺、纹样与传承。': ['的历史、工艺、纹样与传承。','สำรวจประวัติศาสตร์ งานช่าง ลวดลาย และการสืบทอด','Explore its history, craftsmanship, motifs and heritage.'],
    '一座建筑里的': ['一座建筑里的','ภายในสถาปัตยกรรมหนึ่งหลัง','Inside a Building'], '雕刻美术馆': ['雕刻美术馆','พิพิธภัณฑ์ศิลปะการแกะสลัก','A Gallery of Carving Art'],
    '三条参观路线': ['三条参观路线','เส้นทางเข้าชม 3 รูปแบบ','Three Exhibition Routes'], '看历史': ['看历史','ประวัติศาสตร์','Explore History'],
    '看手艺': ['看手艺','งานช่าง','Explore Craft'], '看纹样': ['看纹样','ลวดลาย','Explore Motifs'],
    '沿革 · 地域 · 非遗': ['沿革 · 地域 · 非遗','พัฒนาการ · ท้องถิ่น · มรดกภูมิปัญญา','History · Region · Heritage'],
    '材料 · 工序 · 技法': ['材料 · 工序 · 技法','วัสดุ · ขั้นตอน · เทคนิค','Materials · Process · Techniques'],
    '题材 · 寓意 · 典故': ['题材 · 寓意 · 典故','หัวข้อ · ความหมาย · เรื่องราว','Themes · Meanings · Stories'],
    '精选观看': ['精选观看','ไฮไลต์ที่คัดสรร','Selected Highlights'], '四个细节，四种节奏': ['四个细节，四种节奏','รายละเอียดสี่แบบ จังหวะการชมสี่รูปแบบ','Four Details, Four Rhythms'],
    '历史沿革': ['历史沿革','พัฒนาการทางประวัติศาสตร์','History'], '一门手艺在建筑与生活中的生长': ['一门手艺在建筑与生活中的生长','การเติบโตของงานช่างในสถาปัตยกรรมและชีวิตประจำวัน','A Craft Shaped by Architecture and Everyday Life'],
    '四个观看节点': ['四个观看节点','จุดชม 4 ช่วงเวลา','Four Moments in History'], '唐代溯源': ['唐代溯源','ย้อนรอยถึงราชวงศ์ถัง','Tang Dynasty'],
    '明代': ['明代','ราชวงศ์หมิง','Ming Dynasty'], '清代': ['清代','ราชวงศ์ชิง','Qing Dynasty'], '发展': ['发展','พัฒนาการ','Development'],
    '兴盛': ['兴盛','รุ่งเรือง','Flourishing'], '传承': ['传承','การสืบทอด','Heritage'], '源流': ['源流','ต้นกำเนิด','Origins'],
    '读一件木雕,': ['读一件木雕,','การอ่านงานแกะสลักไม้หนึ่งชิ้น','Reading a Woodcarving,'], '也在读一座房子。': ['也在读一座房子。','ก็เหมือนอ่านเรื่องราวของบ้านหนึ่งหลัง','Is Also Reading a House.'],
    '地域': ['地域','ท้องถิ่น','Region'], '文化': ['文化','วัฒนธรรม','Culture'], '山水之间的村落、家族与手艺': ['山水之间的村落、家族与手艺','หมู่บ้าน ตระกูล และงานช่างท่ามกลางขุนเขาสายน้ำ','Villages, Families and Craft Amid Mountains and Rivers'],
    '从山水到一扇窗': ['从山水到一扇窗','จากภูมิทัศน์สู่หน้าต่างหนึ่งบาน','From Landscape to a Window'], '山林': ['山林','ป่าเขา','Mountains and Forests'],
    '村落': ['村落','หมู่บ้าน','Village'], '宅院与祠堂': ['宅院与祠堂','เรือนพักและศาลบรรพชน','Residences and Ancestral Halls'],
    '材料': ['材料','วัสดุ','Materials'], '与工具': ['与工具','และเครื่องมือ','& Tools'], '好的雕刻，先从认识一块木头开始。': ['好的雕刻，先从认识一块木头开始。','งานแกะสลักที่ดีเริ่มจากการทำความรู้จักเนื้อไม้','Good carving begins with understanding the wood.'], 'A 纹理': ['A 纹理','A ลายไม้','A Grain'], 'B 硬度': ['B 硬度','B ความแข็ง','B Hardness'], 'C 含水': ['C 含水','C ความชื้น','C Mositure'],
    '看木三问': ['看木三问','สามคำถามในการเลือกไม้','Three Questions About Wood'], '纹理走向': ['纹理走向','ทิศทางของเสี้ยนไม้','Grain Direction'],
    '软硬与韧性': ['软硬与韧性','ความแข็งและความเหนียว','Hardness and Flexibility'], '干湿状态': ['干湿状态','ระดับความชื้น','Moisture Condition'],
    '工具图鉴': ['工具图鉴','แคตตาล็อกเครื่องมือ','Tool Catalogue'], '表面与痕迹': ['表面与痕迹','พื้นผิวและร่องรอย','Surfaces and Traces'], 
    'S1　卷叶面': ['S1　卷叶面','S1 พื้นผิวใบม้วน','S1 Curled Leaf Surface'], 'S2　细叶脉': ['S2　细叶脉','S2 เส้นใบละเอียด','S2 Fine Leaf Veins'], 'S3　深层体块': ['S3　深层体块','S3 มิติรูปทรงเชิงลึก','S3 Deep Form'], 'S4　圆形结构': ['S4　圆形结构','S4 โครงสร้างทรงกลม','S4 Circular Structure'], '工序流程': ['工序流程','ขั้นตอนการทำงาน','Process'], '一块木料如何变成一件作品？向下滚动，沿着五个步骤观看。': ['一块木料如何变成一件作品？向下滚动，沿着五个步骤观看。','ไม้หนึ่งชิ้นกลายเป็นผลงานได้อย่างไร? เลื่อนลงเพื่อชมทั้งห้าขั้นตอน','How does a piece of wood become an artwork? Scroll through the five steps.'],
    '选材': ['选材','การเลือกไม้','Selecting Wood'], '构思与画稿': ['构思与画稿','การคิดแบบและร่างภาพ','Concept and Sketch'], '粗坯': ['粗坯','การขึ้นรูปหยาบ','Rough Shaping'],
    '细雕': ['细雕','การแกะสลักละเอียด','Fine Carving'], '修整与完成': ['修整与完成','การเก็บรายละเอียดและทำให้สมบูรณ์','Finishing'],
    '从粗到细': ['从粗到细','จากหยาบสู่ละเอียด','From Rough to Fine'], '之前 · 备料': ['之前 · 备料','ก่อนหน้า · เตรียมวัสดุ','Before · Preparation'], '之后 · 细刻': ['之后 · 细刻','หลังจากนั้น · แกะสลักละเอียด','After · Fine Carving'],
    '线 → 面 → 空': ['线 → 面 → 空','เส้น → พื้นผิว → ช่องโปร่ง','Line → Surface → Space'], '线刻': ['线刻','การแกะเส้น','Line Carving'], '浮雕': ['浮雕','ภาพนูน','Relief Carving'], '透雕': ['透雕','การแกะฉลุโปร่ง','Openwork Carving'],
    '并排比较': ['并排比较','เปรียบเทียบเคียงกัน','Side-by-side Comparison'], '题材纹样': ['题材纹样','หัวข้อและลวดลาย','Themes & Motifs'], '一面可以慢慢看的图像墙': ['一面可以慢慢看的图像墙','ผนังภาพที่ชวนให้ค่อย ๆ พิจารณา','A Gallery Wall to Explore Slowly'],
    '人物故事': ['人物故事','เรื่องราวของบุคคล','People and Stories'], '瑞兽与动物': ['瑞兽与动物','สัตว์มงคลและสัตว์ต่าง ๆ','Auspicious Beasts and Animals'], '装饰纹样': ['装饰纹样','ลวดลายประดับ','Decorative Motifs'],
    '吉祥': ['吉祥','สิริมงคล','Auspicious'], '寓意': ['寓意','และความหมาย','Meanings'], '图像怎样说出祝愿': ['图像怎样说出祝愿','ภาพสื่อคำอวยพรได้อย่างไร','How Images Express Good Wishes'],
    '福': ['福','โชคลาภ','Fortune'], '贵': ['贵','มั่งคั่ง','Wealth'], '清': ['清','บริสุทธิ์','Purity'], '蝙蝠': ['蝙蝠','ค้างคาว','Bat'], '牡丹': ['牡丹','ดอกโบตั๋น','Peony'], '莲花': ['莲花','ดอกบัว','Lotus'],
    '卷一': ['卷一','บทที่หนึ่ง','Volume One'], '典故': ['典故','เรื่องราวอ้างอิง','Allusions'], '出处': ['出处','แหล่งที่มา','Sources'], '第一章': ['第一章','บทที่ 1','Chapter One'], '第二章': ['第二章','บทที่ 2','Chapter Two'], '第三章': ['第三章','บทที่ 3','Chapter Three'], '第四章': ['第四章','บทที่ 4','Chapter Four'],
    '人物': ['人物','บุคคล','People'], '情节': ['情节','เหตุการณ์','Plot'], '表达': ['表达','ความหมาย','Expression'], '章节示范': ['章节示范','ตัวอย่างการอ่านเรื่องราว','Chapter Example'],
    '建筑构件实例': ['建筑构件实例','ตัวอย่างองค์ประกอบสถาปัตยกรรม','Architectural Elements'], '一座房子，三种观看高度': ['一座房子，三种观看高度','บ้านหนึ่งหลัง มองได้สามมุมมอง','One House, Three Viewing Heights'],
    '梁枋与梁架': ['梁枋与梁架','คานและโครง','Beams and Beam Frames'], '门窗与隔扇': ['门窗与隔扇','ประตู หน้าต่าง และบานกั้น','Doors, Windows and Screens'], '栏板与装饰构件': ['栏板与装饰构件','ราวกันตกและของตกแต่ง','Railings and Decorative Elements'],
    '手,': ['手,','จากรุ่น','Across'], '传给手。': ['传给手。','สู่รุ่น','To Another.'], '保护与传承': ['保护与传承','การอนุรักษ์และสืบทอด','Preservation & Heritage'], '记录工艺': ['记录工艺','กระบวนการช่าง','Document the Craft'], '保护作品': ['保护作品','อนุรักษ์ผลงาน','Preserve the Works'], '扩大参与': ['扩大参与','ขยายการมีส่วนร่วม','Broaden Participation'],
    '当代': ['当代','ร่วมสมัย','Modern'], '创新': ['创新','นวัตกรรม','Creative'], '设计练习': ['设计练习','แบบฝึกหัดการออกแบบ','Design Exercise'], '空间与展陈': ['空间与展陈','พื้นที่และการจัดแสดง','Space and Exhibition Design'], '产品与视觉设计': ['产品与视觉设计','ผลิตภัณฑ์และการออกแบบภาพลักษณ์','Product and Visual Design'], '数字化传播': ['数字化传播','การเผยแพร่ผ่านสื่อดิจิทัล','Digital Communication'],
    '精品鉴赏库': ['精品鉴赏库','คลังผลงานชิ้นเอก','Digital Gallery'], 'DIGITAL GALLERY': ['DIGITAL GALLERY','แกลเลอรีดิจิทัล','DIGITAL GALLERY'], '靠近看': ['靠近看','เข้าไปชมใกล้ ๆ','Look Closer'], '慢一点': ['慢一点','ค่อย ๆ ชม','Take Your Time'], '作品细读　No.1': ['作品细读　No.1','รายละเอียดผลงาน No.1','Artwork Study No.1'], '作品细读　No.2': ['作品细读　No.2','รายละเอียดผลงาน No.2','Artwork Study No.2'], '作品细读　No.3': ['作品细读　No.3','รายละเอียดผลงาน No.3','Artwork Study No.3'], '作品细读　No.4': ['作品细读　No.4','รายละเอียดผลงาน No.4','Artwork Study No.4'],
    '题材': ['题材','หัวข้อ','Theme'], '观看重点': ['观看重点','จุดที่ควรสังเกต','Points to Observe'], '空间': ['空间','พื้นที่','Space'], '雕刻工艺': ['雕刻工艺','เทคนิคการแกะสลัก','Carving Techniques '], '待补充': ['待补充','รอเพิ่มเติม','To be added'], '示意图，无实物信息': ['示意图，无实物信息','ภาพประกอบ ไม่มีข้อมูลวัตถุจริง','Illustration; no physical object data'],
    '请输入你的答案': ['请输入你的答案','กรุณาพิมพ์คำตอบ','Enter your answer'], '菜单': ['菜单','เมนู','Menu']
  };

  Object.assign(dict, {
    '梁、枋、门、窗与栏板上，木雕让结构与装饰结合在一起。': ['梁、枋、门、窗与栏板上，木雕让结构与装饰结合在一起。','งานแกะสลักไม้บนคาน กรอบ ประตู หน้าต่าง และแผงราว เชื่อมโครงสร้างเข้ากับการตกแต่ง','Woodcarving on beams, frames, doors, windows and railings brings structure and ornament together.'],
    '这里以“展厅”的方式，带你由整体看到细节。': ['这里以“展厅”的方式，带你由整体看到细节。','นิทรรศการนี้จัดเป็นห้องจัดแสดง พาคุณชมจากภาพรวมไปสู่รายละเอียด','Organized as exhibition halls, this journey moves from the whole to the details.'],
    '官方项目介绍称，婺源': ['官方项目介绍称，婺源','ข้อมูลโครงการอย่างเป็นทางการระบุว่า อู้หยวน','Official project information states that Wuyuan'],
    '三雕的源流可追溯至唐代。': ['三雕的源流可追溯至唐代。','ต้นกำเนิดงานแกะสลักสามแขนงย้อนกลับไปได้ถึงราชวงศ์ถัง','The origins of the Three Carvings can be traced back to the Tang dynasty.'],
    '与徽派建筑营造相伴，': ['与徽派建筑营造相伴，','เติบโตควบคู่กับการก่อสร้างสถาปัตยกรรมแบบฮุย','It developed alongside the construction of Huizhou-style architecture,'],
    '风格常被概括为简练古朴。': ['风格常被概括为简练古朴。','โดยมักมีลักษณะเรียบง่ายและเก่าแก่แบบดั้งเดิม','with a style often described as restrained and archaic.'],
    '徽商兴起后，明清时期': ['徽商兴起后，明清时期','หลังการเติบโตของพ่อค้าฮุย ในสมัยหมิงและชิง','After the rise of Huizhou merchants, during the Ming and Qing dynasties'],
    '达到鼎盛，雕饰趋于繁细。': ['达到鼎盛，雕饰趋于繁细。','งานแกะสลักรุ่งเรืองถึงขีดสุดและมีรายละเอียดประณีตมากขึ้น','it reached its height, with increasingly elaborate decoration.'],
    '徽州三雕列入第一批': ['徽州三雕列入第一批','งานแกะสลักสามแขนงแห่งฮุยโจวได้รับการขึ้นทะเบียนในบัญชีชุดแรกของ','The Huizhou Three Carvings were included in the first batch of'],
    '国家级非遗名录。': ['国家级非遗名录。','มรดกภูมิปัญญาทางวัฒนธรรมที่จับต้องไม่ได้ระดับชาติ','the National Intangible Cultural Heritage list.'],
    '木雕并不独立于生活之外。它依附于梁架、门窗与家具，': ['木雕并不独立于生活之外。它依附于梁架、门窗与家具，','งานแกะสลักไม้ไม่ได้แยกขาดจากชีวิตประจำวัน แต่เป็นส่วนหนึ่งของโครงคาน ประตู หน้าต่าง และเฟอร์นิเจอร์','Woodcarving is not separate from everyday life. It is integrated into frames, doors, windows and furniture,'],
    '随营造需求、居住礼俗和审美趣味而变化。': ['随营造需求、居住礼俗和审美趣味而变化。','และเปลี่ยนแปลงไปตามความต้องการด้านการก่อสร้าง ขนบการอยู่อาศัย และรสนิยมทางสุนทรียะ','changing with building needs, domestic customs and aesthetic tastes.'],
    '因此，看历史不只看“越来越精细”，也要看它装在哪里、': ['因此，看历史不只看“越来越精细”，也要看它装在哪里、','ดังนั้น การศึกษาประวัติศาสตร์ไม่ได้ดูเพียงความประณีตที่เพิ่มขึ้น แต่ต้องดูด้วยว่างานถูกติดตั้งไว้ที่ใด','Therefore, history is not only about increasing refinement; it is also about where the carving is placed,'],
    '为谁而做、表达了什么。': ['为谁而做、表达了什么。','สร้างขึ้นเพื่อใคร และต้องการสื่อความหมายอะไร','who it was made for and what it expresses.'],
    '从地理环境进入徽州建筑，': ['从地理环境进入徽州建筑，','เริ่มจากสภาพภูมิศาสตร์เพื่อทำความเข้าใจสถาปัตยกรรมฮุยโจว','Begin with the geographical environment to understand Huizhou architecture,'],
    '再走近木雕所在的日常空间。': ['再走近木雕所在的日常空间。','แล้วเข้าไปใกล้พื้นที่ในชีวิตประจำวันที่มีงานแกะสลักไม้ปรากฏอยู่','then move closer to the everyday spaces where woodcarving is found.'],
    '关系示意图（非地理地图）': ['关系示意图（非地理地图）','แผนภาพแสดงความสัมพันธ์ (ไม่ใช่แผนที่ภูมิศาสตร์)','Relationship diagram (not a geographical map)'],
    '提供木材与营造背景': ['提供木材与营造背景','เป็นแหล่งไม้และบริบทของการก่อสร้าง','Provides timber and a setting for construction'],
    '依山傍水的聚居空间': ['依山傍水的聚居空间','พื้นที่ตั้งถิ่นฐานที่อิงภูเขาและสายน้ำ','A settlement nestled among hills and water'],
    '木雕被看见与使用之处': ['木雕被看见与使用之处','สถานที่ที่ผู้คนมองเห็นและใช้งานงานแกะสลักไม้','Places where woodcarving is seen and used'],
    '环境｜白墙黛瓦与水岸': ['环境｜白墙黛瓦与水岸','สิ่งแวดล้อม | ผนังสีขาว กระเบื้องสีเข้ม และริมน้ำ','Environment | White walls, dark tiles and waterfronts'],
    '风景不是背景,': ['风景不是背景,','ทิวทัศน์ไม่ใช่เพียงฉากหลัง','Landscape is not merely a backdrop,'],
    '而是理解建筑的起点。': ['而是理解建筑的起点。','แต่เป็นจุดเริ่มต้นในการทำความเข้าใจสถาปัตยกรรม','but the starting point for understanding architecture.'],
    '生活｜门楼之内的起居与礼俗': ['生活｜门楼之内的起居与礼俗','ชีวิต | การอยู่อาศัยและธรรมเนียมภายในซุ้มประตู','Life | Domestic routines and customs beyond the gateway'],
    '因材施艺：按木材的纹理与': ['因材施艺：按木材的纹理与','ทำงานให้เหมาะกับวัสดุ: พิจารณาเสี้ยนไม้และ','Work with the material: consider the grain and'],
    '软硬安排雕刻。': ['软硬安排雕刻。','ความแข็งอ่อนของไม้ก่อนกำหนดวิธีแกะสลัก','hardness when planning the carving.'],
    '宅第与宗祠中的装饰，常与': ['宅第与宗祠中的装饰，常与','ลวดลายในบ้านพักและศาลบรรพชนมักเชื่อมโยงกับ','Decorations in residences and ancestral halls are often linked to'],
    '家风、礼俗相联系。': ['家风、礼俗相联系。','ค่านิยมของตระกูลและธรรมเนียมประเพณี','family values and social customs.'],
    '门窗、家具在使用中被': ['门窗、家具在使用中被','ประตู หน้าต่าง และเฟอร์นิเจอร์เป็นสิ่งที่ผู้คน','Doors, windows and furniture are'],
    '反复观看。': ['反复观看。','พบเห็นและมองซ้ำในชีวิตประจำวัน','repeatedly viewed in everyday use.'],
    '项目名称　徽州三雕（含木雕）': ['项目名称　徽州三雕（含木雕）','ชื่อโครงการ: งานแกะสลักสามแขนงแห่งฮุยโจว (รวมงานแกะสลักไม้)','Project: Huizhou Three Carvings (including woodcarving)'],
    '项目编号　VII-37　｜　2006 年第一批国家级非遗': ['项目编号　VII-37　｜　2006 年第一批国家级非遗','รหัสโครงการ VII-37 | มรดกภูมิปัญญาทางวัฒนธรรมระดับชาติชุดแรก ปี 2006','Project No. VII-37 | First batch of National Intangible Cultural Heritage, 2006'],
    '一刀一凿的手上经验': ['一刀一凿的手上经验','ประสบการณ์จากการใช้มีดและสิ่วทีละจังหวะ','Hands-on experience with every cut and chisel stroke'],
    '与建筑结构相依相成': ['与建筑结构相依相成','สัมพันธ์และเกื้อหนุนกับโครงสร้างสถาปัตยกรรม','Interdependent with architectural structure'],
    '承载地方生活与观念': ['承载地方生活与观念','บันทึกวิถีชีวิตและแนวคิดของท้องถิ่น','Carries local ways of life and ideas'],
    '非遗保护的核心,': ['非遗保护的核心,','หัวใจของการอนุรักษ์มรดกภูมิปัญญา','The core of intangible heritage preservation'],
    '是让手艺继续活着。': ['是让手艺继续活着。','คือการทำให้งานช่างยังคงมีชีวิตอยู่','is keeping the craft alive.'],
    '作品可以进入展柜，技艺却需要在人与人之间传递：': ['作品可以进入展柜，技艺却需要在人与人之间传递：','ผลงานสามารถจัดแสดงในตู้ได้ แต่ทักษะต้องถ่ายทอดจากคนสู่คน','Artworks can be placed in display cases, but skills must pass from person to person:'],
    '看料、用刀、判断层次，都依靠长期练习。': ['看料、用刀、判断层次，都依靠长期练习。','การเลือกเนื้อไม้ การใช้มีด และการประเมินชั้นความลึก ล้วนต้องอาศัยการฝึกฝนระยะยาว','Selecting wood, using tools and judging depth all require long practice.'],
    '记录与展示之外，也要让学习者有机会真正动手。': ['记录与展示之外，也要让学习者有机会真正动手。','นอกจากการบันทึกและจัดแสดงแล้ว ผู้เรียนควรมีโอกาสลงมือทำจริงด้วย','Beyond documentation and display, learners should have opportunities to practise.'],
    '师与徒 · 看与做 · 记与传': ['师与徒 · 看与做 · 记与传','ครูและศิษย์ · ดูและลงมือทำ · บันทึกและถ่ายทอด','Master and Apprentice · Observe and Make · Record and Pass On'],
    '构图、层次与空间表达': ['构图、层次与空间表达','องค์ประกอบภาพ มิติ และการสื่อพื้นที่','Composition, depth and spatial expression'],
    '内容待补充（该条目的展开内容在原设计中未提供）': ['内容待补充（该条目的展开内容在原设计中未提供）','รอเพิ่มเติมเนื้อหา (แบบออกแบบต้นฉบับไม่ได้ระบุรายละเอียดส่วนนี้)','Content to be added (the original design did not provide expanded content)'],
    '建筑与生活方式的实物线索': ['建筑与生活方式的实物线索','หลักฐานเชิงวัตถุเกี่ยวกับสถาปัตยกรรมและวิถีชีวิต','Material evidence of architecture and ways of life'],
    '因材施艺与精细协作': ['因材施艺与精细协作','การทำงานตามคุณสมบัติวัสดุและการประสานงานอย่างประณีต','Material-sensitive craftsmanship and precise collaboration'],
    '顺纹与逆纹影响下刀方式，': ['顺纹与逆纹影响下刀方式，','การแกะตามหรือทวนเสี้ยนไม้ส่งผลต่อวิธีลงมีด','Carving with or against the grain affects how the tool is used,'],
    '也影响成品的视觉节奏。': ['也影响成品的视觉节奏。','และยังส่งผลต่อจังหวะทางสายตาของผลงาน','and also influences the visual rhythm of the finished work.'],
    '大构件与精细雕件，': ['大构件与精细雕件，','ชิ้นส่วนขนาดใหญ่และงานแกะสลักละเอียด','Large components and finely carved pieces'],
    '对木材性能的要求不同。': ['对木材性能的要求不同。','ต้องการคุณสมบัติของไม้แตกต่างกัน','require different wood properties.'],
    '含水变化会带来收缩、': ['含水变化会带来收缩、','การเปลี่ยนแปลงของความชื้นอาจทำให้ไม้หดตัว','Changes in moisture content can cause shrinkage,'],
    '开裂与变形的风险。': ['开裂与变形的风险。','แตกร้าว และเสียรูป','cracking and deformation.'],
    '常见用材：大木雕多用枫、樟、柏、槠；细木雕选用楠、枣、杨、桃等纹理细密的木材。': ['常见用材：大木雕多用枫、樟、柏、槠；细木雕选用楠、枣、杨、桃等纹理细密的木材。','ไม้ที่นิยมใช้: งานแกะสลักชิ้นใหญ่มักใช้เมเปิล การบูร ไซเปรส และไม้โอ๊กจีน ส่วนงานละเอียดเลือกไม้เนื้อละเอียด เช่น น่าน พุทรา ป็อปลาร์ และพีช','Common woods: large carvings often use maple, camphor, cypress and Chinese oak; fine carvings use close-grained woods such as nanmu, jujube, poplar and peach.'],
    '配合敲击，去料、打坯。': ['配合敲击，去料、打坯。','ใช้ร่วมกับการเคาะเพื่อเอาเนื้อไม้ออกและขึ้นรูปเบื้องต้น','Used with tapping to remove material and rough-shape the piece.'],
    '修形、刻线与细部处理。': ['修形、刻线与细部处理。','ปรับรูปทรง แกะเส้น และเก็บรายละเอียด','For shaping, line carving and detail work.'],
    '硬木锤传力；钢丝锯开透空。': ['硬木锤传力；钢丝锯开透空。','ค้อนหัวไม้เนื้อแข็งช่วยส่งแรง ส่วนเลื่อยลวดใช้ตัดช่องโปร่ง','A hardwood mallet transfers force; a wire saw opens pierced spaces.'],
    '依据用途与尺寸取料，': ['依据用途与尺寸取料，','เลือกไม้ตามลักษณะการใช้งานและขนาด','Select wood according to its purpose and dimensions,'],
    '检查纹理、节疤与裂缝。': ['检查纹理、节疤与裂缝。','ตรวจสอบเสี้ยนไม้ ตาไม้ และรอยแตก','checking the grain, knots and cracks.'],
    '确定题材与构图，': ['确定题材与构图，','กำหนดหัวข้อและองค์ประกอบภาพ','Determine the subject and composition,'],
    '将图样放到木料上。': ['将图样放到木料上。','แล้วถ่ายทอดแบบลงบนไม้','then transfer the design onto the wood.'],
    '去除多余木料，': ['去除多余木料，','เอาเนื้อไม้ส่วนเกินออก','Remove excess wood,'],
    '先抓住大形与层次。': ['先抓住大形与层次。','โดยกำหนดรูปทรงใหญ่และชั้นความลึกก่อน','establishing the overall form and layers first.'],
    '逐步刻画人物、枝叶': ['逐步刻画人物、枝叶','ค่อย ๆ แกะรายละเอียดของบุคคลและกิ่งใบ','Gradually carve the figures, branches and leaves'],
    '与纹理等细部。': ['与纹理等细部。','รวมถึงลวดลายและรายละเอียดต่าง ๆ','and other fine details.'],
    '打磨、检查，': ['打磨、检查，','ขัดและตรวจสอบ','Sand and inspect,'], '再揩油上漆。': ['再揩油上漆。','จากนั้นลงน้ำมันและเคลือบสี','then apply oil and lacquer.'],
    '线刻｜用深度的变化理解三种常见手法': ['线刻｜用深度的变化理解三种常见手法','การแกะเส้น | ทำความเข้าใจเทคนิคที่พบบ่อยสามแบบผ่านระดับความลึก','Line Carving | Understanding three common techniques through depth'],
    '以刻线勾勒形象，': ['以刻线勾勒形象，','ใช้เส้นแกะสลักเพื่อร่างรูปทรง','Use carved lines to outline the image,'], '看线条的走向与疏密。': ['看线条的走向与疏密。','พิจารณาทิศทางและความถี่ของเส้น','observing their direction and density.'],
    '图像从底面凸起，': ['图像从底面凸起，','ภาพนูนขึ้นจากพื้นหลัง','The image rises from the background,'], '看高低与光影。': ['看高低与光影。','สังเกตระดับสูงต่ำและแสงเงา','revealing variations in height and light.'],
    '镂去部分木料，': ['镂去部分木料，','เจาะและนำเนื้อไม้บางส่วนออก','Remove selected portions of the wood,'], '看虚实与前后空间。': ['看虚实与前后空间。','พิจารณาพื้นที่ทึบ โปร่ง และระยะหน้า-หลัง','observing solid and open areas and front-to-back space.'],
    '注意线条、阴影与空隙': ['注意线条、阴影与空隙','สังเกตเส้น เงา และช่องว่าง','Notice the lines, shadows and openings'],
    '实际作品常把多种技法结合使用，圆雕也很常见。': ['实际作品常把多种技法结合使用，圆雕也很常见。','ผลงานจริงมักผสมผสานเทคนิคหลายรูปแบบ และยังพบงานแกะสลักลอยตัวอยู่บ่อยครั้ง','Actual works often combine several techniques; sculpture in the round is also common.'],
    '一只鸟，藏在枝叶之间': ['一只鸟，藏在枝叶之间','นกตัวหนึ่งซ่อนอยู่ท่ามกลางกิ่งและใบไม้','A Bird Hidden Among Branches and Leaves'],
    '花叶向四周铺开，留出小鸟停驻的位置。': ['花叶向四周铺开，留出小鸟停驻的位置。','ดอกไม้และใบไม้แผ่กระจายออกโดยเว้นพื้นที่ให้นกตัวเล็กเกาะพัก','Flowers and leaves spread outward, leaving a place for a small bird to perch.'],
    '主体靠轮廓与姿态被辨认，': ['主体靠轮廓与姿态被辨认，','ตัวแบบหลักจำแนกได้จากเส้นรอบรูปและท่าทาง','The main subject is recognized by its outline and posture,'],
    '背景靠重复与变化形成节奏。': ['背景靠重复与变化形成节奏。','ส่วนพื้นหลังสร้างจังหวะด้วยการซ้ำและการเปลี่ยนแปลง','while repetition and variation create rhythm in the background.'],
    '试着找一找：视线先落在哪里？': ['试着找一找：视线先落在哪里？','ลองสังเกตดูว่า สายตาของคุณมองไปที่จุดใดก่อน?','Try to find it: where does your eye land first?'],
    '“蝠”与“福”同音，': ['“蝠”与“福”同音，','คำว่า “ค้างคาว” (蝠) พ้องเสียงกับคำว่า “โชค” (福) ในภาษาจีน','In Chinese, the word for “bat” (蝠) sounds like “good fortune” (福),'],
    '常借以表达对福气的期盼。': ['常借以表达对福气的期盼。','จึงมักใช้สื่อถึงความปรารถนาให้มีโชคลาภ','and is often used to express wishes for good fortune.'],
    '牡丹花形饱满，': ['牡丹花形饱满，','ดอกโบตั๋นมีรูปทรงอวบเต็ม','The peony has a full, rounded form,'], '常用来象征富贵。': ['常用来象征富贵。','จึงมักเป็นสัญลักษณ์ของความมั่งคั่งและเกียรติยศ','and commonly symbolizes wealth and status.'],
    '莲常与清雅相联系；': ['莲常与清雅相联系；','ดอกบัวมักเชื่อมโยงกับความบริสุทธิ์และสง่างาม','The lotus is often associated with purity and elegance;'], '“莲”“连”同音，也可寓连续。': ['“莲”“连”同音，也可寓连续。','คำว่า “บัว” (莲) พ้องเสียงกับ “ต่อเนื่อง” (连) จึงสื่อถึงความต่อเนื่องได้ด้วย','“lotus” (莲) also sounds like “continuous” (连), suggesting continuity.'],
    '读图之前，先问：': ['读图之前，先问：','ก่อนอ่านภาพ ลองถามตัวเองก่อนว่า','Before interpreting an image, first ask:'], '画里是谁？正在发生什么？': ['画里是谁？正在发生什么？','ใครอยู่ในภาพ? และกำลังเกิดเหตุการณ์อะไร?','Who is in the scene? What is happening?'], '依据来自哪里？': ['依据来自哪里？','มีหลักฐานอ้างอิงจากที่ใด?','Where does the evidence come from?'],
    '画中有谁？': ['画中有谁？','ใครอยู่ในภาพ?','Who appears in the scene?'], '从衣冠、器物与位置': ['从衣冠、器物与位置','พิจารณาเครื่องแต่งกาย สิ่งของ และตำแหน่ง','Look at clothing, objects and positions'], '辨认人物的身份线索。': ['辨认人物的身份线索。','เพื่อค้นหาเบาะแสเกี่ยวกับตัวตนของบุคคล','to identify clues to each person’s identity.'],
    '发生了什么？': ['发生了什么？','เกิดอะไรขึ้น?','What happened?'], '从动作、视线与场景': ['从动作、视线与场景','พิจารณาท่าทาง สายตา และฉาก','Look at gestures, gazes and the setting'], '判断人物之间的关系。': ['判断人物之间的关系。','เพื่อทำความเข้าใจความสัมพันธ์ระหว่างบุคคล','to understand the relationships between figures.'],
    '依据在哪里？': ['依据在哪里？','หลักฐานอยู่ที่ใด?','Where is the evidence?'], '对照文献、戏曲或': ['对照文献、戏曲或','เปรียบเทียบกับเอกสาร วรรณกรรมการแสดง หรือ','Compare with written records, opera or'], '地方记述，注明来源。': ['地方记述，注明来源。','บันทึกท้องถิ่น พร้อมระบุแหล่งที่มา','local accounts, and cite the source.'],
    '为何这样刻？': ['为何这样刻？','เหตุใดจึงแกะสลักเช่นนี้?','Why was it carved this way?'], '思考取舍、构图与': ['思考取舍、构图与','พิจารณาการเลือกเนื้อหา องค์ประกอบภาพ และ','Consider selection, composition and'], '想传达的观念。': ['想传达的观念。','แนวคิดที่ต้องการสื่อสาร','the ideas intended to be conveyed.'],
    '一场对话,': ['一场对话,','บทสนทนาหนึ่งฉาก','A Conversation,'], '如何被刻出来？': ['如何被刻出来？','ถูกถ่ายทอดผ่านงานแกะสลักได้อย่างไร?','How Can It Be Carved?'],
    '四位人物分成两组，相向而立；': ['四位人物分成两组，相向而立；','บุคคลสี่คนแบ่งเป็นสองกลุ่ม ยืนหันหน้าเข้าหากัน','Four figures face each other;'], '屋檐与树木把画面分出前后。': ['屋檐与树木把画面分出前后。','ชายคาและต้นไม้ช่วยแบ่งระยะหน้าและหลังของภาพ','framed by eves and trees.'],
    '以上是可以直接从图中观察到的内容。': ['以上是可以直接从图中观察到的内容。','ข้อมูลข้างต้นเป็นสิ่งที่สังเกตได้โดยตรงจากภาพ','The points above can be observed directly in the image.'], '人物姓名与典故，需有可靠资料才能认定。': ['人物姓名与典故，需有可靠资料才能认定。','การระบุชื่อบุคคลและเรื่องราวอ้างอิงต้องอาศัยข้อมูลที่น่าเชื่อถือ','Identifying figures and allusions requires reliable sources.'],
    '把木雕放回房子里看：结构、分隔与装饰如何相连': ['把木雕放回房子里看：结构、分隔与装饰如何相连','มองงานแกะสลักไม้ในบริบทของบ้าน: โครงสร้าง การแบ่งพื้นที่ และการตกแต่งเชื่อมโยงกันอย่างไร','See woodcarving in its architectural context: how structure, partition and decoration connect.'],
    '上看梁架，平视门窗，近看栏板。': ['上看梁架，平视门窗，近看栏板。','มองขึ้นไปยังโครงคาน มองระดับสายตาที่ประตูหน้าต่าง และเข้าไปชมแผงราวอย่างใกล้ชิด','Look up at the beams, view doors and windows at eye level, and examine railings up close.'],
    '建筑让雕刻有了远近与先后。': ['建筑让雕刻有了远近与先后。','สถาปัตยกรรมทำให้งานแกะสลักมีระยะและลำดับการมอง','Architecture gives carving a sense of distance and viewing sequence.'],
    '承托与连接的部位；雕饰需顾及构件的受力。': ['承托与连接的部位；雕饰需顾及构件的受力。','เป็นส่วนรองรับและเชื่อมต่อ โครงสร้างตกแต่งต้องคำนึงถึงแรงที่กระทำต่อชิ้นส่วน','These parts support and connect; ornamentation must account for structural loads.'],
    '分隔内外，也调节光线与视线；常用镂空。': ['分隔内外，也调节光线与视线；常用镂空。','แบ่งพื้นที่ภายในและภายนอก พร้อมควบคุมแสงและมุมมอง มักใช้เทคนิคฉลุโปร่ง','They separate interior and exterior while shaping light and sightlines, often using openwork.'],
    '位于人容易走近之处，细节可以近距离观看。': ['位于人容易走近之处，细节可以近距离观看。','อยู่ในตำแหน่งที่ผู้คนเข้าไปใกล้ได้ง่าย จึงชมรายละเอียดได้จากระยะใกล้','Placed where people can approach easily, allowing close inspection of details.'],
    '手艺的未来，在工作台旁发生：': ['手艺的未来，在工作台旁发生：','อนาคตของงานช่างเกิดขึ้นข้างโต๊ะทำงาน','The future of the craft takes shape beside the workbench:'], '一人示范，一人尝试，': ['一人示范，一人尝试，','คนหนึ่งสาธิต อีกคนหนึ่งทดลองทำ','one person demonstrates while another tries,'], '在反复修正中学会判断。': ['在反复修正中学会判断。','เรียนรู้การตัดสินใจผ่านการปรับแก้ซ้ำ ๆ','learning to judge through repeated adjustments.'],
    '画面为传习场景示意，并非特定传承人。': ['画面为传习场景示意，并非特定传承人。','ภาพนี้เป็นตัวอย่างสถานการณ์การถ่ายทอดความรู้ ไม่ใช่ผู้สืบทอดคนใดคนหนึ่งโดยเฉพาะ','The scene illustrates knowledge transmission; it does not depict a specific heritage bearer.'],
    '“看十遍，不如亲手刻一次。”': ['“看十遍，不如亲手刻一次。”','“ดูสิบครั้ง ก็ไม่เท่ากับลงมือแกะสลักเองสักครั้ง”','“Watching ten times is no match for carving once yourself.”'], '— 展览导语': ['— 展览导语','— คำเกริ่นนำของนิทรรศการ','— Exhibition Introduction'],
    '拍摄操作过程，记下工具、': ['拍摄操作过程，记下工具、','บันทึกภาพขั้นตอนการทำงาน พร้อมจดข้อมูลเครื่องมือ','Film the working process and record the tools,'], '步骤与师傅的口述经验。': ['步骤与师傅的口述经验。','ขั้นตอน และประสบการณ์จากคำบอกเล่าของช่างฝีมือ','steps and the craftsperson’s oral knowledge.'],
    '监测温湿度与虫害，': ['监测温湿度与虫害，','ติดตามอุณหภูมิ ความชื้น และแมลงศัตรูไม้','Monitor temperature, humidity and pests,'], '以最小干预的方式修护。': ['以最小干预的方式修护。','ซ่อมแซมโดยแทรกแซงให้น้อยที่สุด','and repair with minimal intervention.'],
    '开设工作坊与校园课程，': ['开设工作坊与校园课程，','จัดเวิร์กช็อปและหลักสูตรในสถานศึกษา','Offer workshops and school courses,'], '让更多人接触并理解手艺。': ['让更多人接触并理解手艺。','เพื่อให้ผู้คนเข้าถึงและเข้าใจงานช่างมากขึ้น','so more people can experience and understand the craft.'],
    '从“看见作品”到“看见做作品的人”': ['从“看见作品”到“看见做作品的人”','จาก “การมองเห็นผลงาน” สู่ “การมองเห็นผู้สร้างผลงาน”','From “Seeing the Artwork” to “Seeing the Maker”'],
    '记录劳动过程，让经验、耐心与协作同样被尊重。': ['记录劳动过程，让经验、耐心与协作同样被尊重。','บันทึกกระบวนการทำงาน เพื่อให้ประสบการณ์ ความอดทน และความร่วมมือได้รับการยอมรับเช่นกัน','Document the labour so that experience, patience and collaboration are also respected.'],
    '传承不是复制图案，': ['传承不是复制图案，','การสืบทอดไม่ใช่การลอกเลียนลวดลาย','Heritage is not about copying patterns,'], '而是理解方法后，重新设计。': ['而是理解方法后，重新设计。','แต่คือการเข้าใจวิธีคิด แล้วนำมาออกแบบใหม่','but understanding the method and designing anew.'],
    '层次 · 镂空 · 节奏 · 因材施艺': ['层次 · 镂空 · 节奏 · 因材施艺','มิติ · ช่องโปร่ง · จังหวะ · การทำงานตามคุณสมบัติวัสดุ','Depth · Openwork · Rhythm · Material-sensitive Craft'],
    'NOW　空间中的陈设': ['NOW　空间中的陈设','NOW การจัดวางในพื้นที่','NOW Objects in Space'], 'THEN　建筑中的构件': ['THEN　建筑中的构件','THEN องค์ประกอบในสถาปัตยกรรม','THEN Architectural Elements'],
    '借镂空的虚实做隔断与灯光，': ['借镂空的虚实做隔断与灯光，','นำจังหวะทึบและโปร่งของงานฉลุมาใช้กับฉากกั้นและแสง','Use the interplay of solid and openwork for partitions and lighting,'], '让影子参与叙事。': ['让影子参与叙事。','ให้เงาเป็นส่วนหนึ่งของการเล่าเรื่อง','allowing shadows to take part in the narrative.'],
    '提取层次与节奏，转化为': ['提取层次与节奏，转化为','ดึงแนวคิดเรื่องมิติและจังหวะมาปรับใช้เป็น','Extract depth and rhythm and transform them into'], '家具、器物与版式语言。': ['家具、器物与版式语言。','ภาษาการออกแบบเฟอร์นิเจอร์ วัตถุ และงานจัดหน้า','design languages for furniture, objects and layouts.'],
    '用高清影像与三维模型，': ['用高清影像与三维模型，','ใช้ภาพความละเอียดสูงและโมเดลสามมิติ','Use high-resolution images and 3D models'], '让细节可以放大、旋转。': ['让细节可以放大、旋转。','เพื่อให้สามารถขยายและหมุนดูรายละเอียดได้','so details can be enlarged and rotated.'],
    '把一扇窗，': ['把一扇窗，','เปลี่ยนหน้าต่างหนึ่งบาน','Turn a window'], '变成一束光。': ['变成一束光。','ให้กลายเป็นลำแสงหนึ่งสาย','into a beam of light.'],
    '保留“遮与透”的关系，简化具体图案：': ['保留“遮与透”的关系，简化具体图案：','รักษาความสัมพันธ์ระหว่างการบังและการโปร่ง แล้วลดทอนลวดลายเฉพาะ','Keep the relationship between concealment and openness while simplifying the specific pattern:'], '先观察，再抽取规则，最后放进新的使用场景。': ['先观察，再抽取规则，最后放进新的使用场景。','เริ่มจากการสังเกต สกัดกฎเกณฑ์ แล้วนำไปใช้ในบริบทใหม่','Observe first, extract the principles, then apply them in a new context.'],
    '没有找到匹配的作品——可以试试“花鸟”“人物”“瑞兽”或“建筑构件”。': ['没有找到匹配的作品——可以试试“花鸟”“人物”“瑞兽”或“建筑构件”。','ไม่พบผลงานที่ตรงกัน ลองค้นหา “ดอกไม้และนก” “บุคคล” “สัตว์มงคล” หรือ “องค์ประกอบอาคาร”','No matching works found. Try “Flowers & Birds”, “People”, “Auspicious Beasts” or “Architectural Elements”.'],
    '凤鸟花卉雕板': ['凤鸟花卉雕板','แกะสลักลายฟีนิกซ์และดอกไม้','Phoenix and Floral Carved Panel'], '瑞兽 · 设计示意': ['瑞兽 · 设计示意','สัตว์มงคล','Auspicious Beast'], 
     '人物叙事雕板': ['人物叙事雕板','แกะสลักเรื่องราวของบุคคล','Narrative Relief Panels'], '人物 · 设计示意': ['人物 · 设计示意','บุคคล','Figures'], '花鸟透雕': ['花鸟透雕','แกะฉลุลายดอกไม้และนก','Openwork Flowers&Birds'], '花鸟 · 设计示意': ['花鸟 · 设计示意','ดอกไม้และนก','Flowers and Birds'], '柱头兽饰': ['柱头兽饰','ลายสัตว์ประดับหัวเสา','Pillar Animal Carvings'], '建筑构件 · 设计示意': ['建筑构件 · 设计示意','องค์ประกอบอาคาร','Architectural Element'], 
    '凤鸟、花卉': ['凤鸟、花卉','ฟีนิกซ์และดอกไม้','Phoenix and Flowers'], '羽毛的重复与花叶的穿插': ['羽毛的重复与花叶的穿插','การซ้ำของลวดลายขนนกและการสอดประสานของดอกใบ','Repeating feathers interwoven with flowers and leaves'], '前景主体与后层纹样': ['前景主体与后层纹样','ตัวแบบหลักด้านหน้าและลวดลายชั้นหลัง','Foreground subject and background motifs'],
    '花叶卷舒': ['花叶卷舒','ใบไม้และกลีบดอกที่พลิ้วไหว','Unfurling Leaves and Petals'], '枝头栖鸟': ['枝头栖鸟','นกเกาะบนกิ่งไม้','Bird Perched on a Branch'], '人物场景': ['人物场景','ฉากบุคคล','Figure Scene'], '凤鸟层叠': ['凤鸟层叠','ชั้นลวดลายฟีนิกซ์','Layered Phoenix Motif'], '图 1　花叶细节': ['图 1  花叶细节','ภาพ 1 รายละเอียดใบและดอก','Fig. 1 Floral Details'], '图 2　禽鸟细节': ['图 2　禽鸟细节','ภาพ 2 รายละเอียดนก','Fig. 2 Bird Details'], '图 3　福寿细节': ['图 3　福寿细节','ภาพ 3 รายละเอียดอักษรโชคและอายุยืน','Fig. 3 Fortune and Longevity Details'], '图 4　人物细节': ['图 4　人物细节','ภาพ 4 รายละเอียดของบุคคล','Fig. 4 Figure Details']
  });


  Object.assign(dict, {
    '木上': ['木上','แกะสลักไม้','WoodCarving'], '徽州': ['徽州','ฮุยโจว','Huizhou'], '2006 年': ['2006 年','ปี 2006','2006'], '细节档案': ['细节档案','คลังรายละเอียด','Detail Archive'],
    '自然与材料': ['自然与材料','ธรรมชาติและวัสดุ','Nature and Materials'], '家族与传统': ['家族与传统','ตระกูลและประเพณี','Family and Tradition'], '审美与日常': ['审美与日常','สุนทรียะในชีวิตประจำวัน','Aesthetics and Daily Life'],
    '艺术地位': ['艺术地位','สถานะทางศิลปะ','Artistic Status'], '与非遗': ['与非遗','และมรดกภูมิปัญญา','& Intangible Heritage'], '从建筑装饰到需要共同守护的传统技艺': ['从建筑装饰到需要共同守护的传统技艺','จากงานตกแต่งสถาปัตยกรรมสู่ภูมิปัญญาช่างดั้งเดิมที่เราต้องร่วมกันดูแล','From Architectural Ornament to a Traditional Craft We Must Safeguard Together'], '技艺': ['技艺','ทักษะช่าง','Craft'], '记忆': ['记忆','ความทรงจำ','Memory'], '艺术价值': ['艺术价值','คุณค่าทางศิลปะ','Artistic Value'], '历史价值': ['历史价值','คุณค่าทางประวัติศาสตร์','Historical Value'], '当代启发': ['当代启发','แรงบันดาลใจร่วมสมัย','Contemporary Inspiration'],
    '雕刀': ['雕刀','มีดแกะสลัก','Carving Knife'], '锤与锯': ['锤与锯','ค้อนและเลื่อย','Mallet & Saw'], '凿': ['凿','สิ่ว','Chisel'],
    '备料阶段关注体块与尺寸；细雕阶段关注边缘、层次与质感。': ['备料阶段关注体块与尺寸；细雕阶段关注边缘、层次与质感。','ขั้นเตรียมวัสดุเน้นรูปทรงโดยรวมและขนาด ส่วนขั้นแกะสลักละเอียดเน้นขอบ มิติ และพื้นผิว','Preparation focuses on overall volume and dimensions; fine carving focuses on edges, depth and texture.'],
    '完成,': ['完成,','การทำให้เสร็จสมบูรณ์','Finishing,'], '不只是“磨光”。': ['不只是“磨光”。','ไม่ได้หมายถึงเพียง “การขัดให้เรียบ”','Is More Than “Polishing”.'], '最后要回到整体：构图是否清楚、层次是否连贯、': ['最后要回到整体：构图是否清楚、层次是否连贯、','ท้ายที่สุดต้องกลับมาพิจารณาภาพรวมว่า องค์ประกอบชัดเจนหรือไม่ มิติสัมพันธ์ต่อเนื่องหรือไม่','Finally, review the whole: is the composition clear, are the layers coherent,'], '细部是否安全稳固。': ['细部是否安全稳固。','และรายละเอียดมั่นคงแข็งแรงหรือไม่','and are the details secure and stable?'], '参考工序：取料、放样、打粗坯、打中坯、': ['参考工序：取料、放样、打粗坯、打中坯、','ขั้นตอนอ้างอิง: เลือกไม้ ถ่ายแบบ ขึ้นรูปหยาบ ขึ้นรูประดับกลาง','Reference process: select wood, transfer the design, rough-shape and intermediate-shape,'], '打细坯、打磨、揩油上漆。本页归纳为五步。': ['打细坯、打磨、揩油上漆。本页归纳为五步。','ขึ้นรูประเอียด ขัด และลงน้ำมันเคลือบสี หน้านี้สรุปเป็นห้าขั้นตอน','fine-shape, sand, oil and lacquer. This page summarizes them in five steps.'],
    '雕刻技法｜用深度的变化理解三种常见手法': ['雕刻技法｜用深度的变化理解三种常见手法','เทคนิคการแกะสลัก | ทำความเข้าใจสามวิธีที่พบบ่อยผ่านระดับความลึก','Carving Techniques | Understanding Three Common Methods Through Depth'], '深度 · 浅': ['深度 · 浅','ความลึก · ตื้น','Depth · Shallow'], '深度 · 中': ['深度 · 中','ความลึก · ปานกลาง','Depth · Medium'], '深度 · 穿透': ['深度 · 穿透','ความลึก · ทะลุโปร่ง','Depth · Through'], '以面塑形：层次贴着底板展开': ['以面塑形：层次贴着底板展开','สร้างรูปทรงด้วยพื้นผิว: มิติของลวดลายยกตัวขึ้นจากแผ่นฐาน','Shaping with surfaces: layers rise from the base plane'], '以空造景：背景被打开，光可以穿过': ['以空造景：背景被打开，光可以穿过','สร้างพื้นที่ด้วยช่องโปร่ง: เปิดพื้นหลังให้แสงลอดผ่าน','Creating space with openings: the background is pierced so light can pass through'], '侧面剖面示意': ['侧面剖面示意','ภาพตัดขวางด้านข้าง','Side Cross-section Diagram'], '叶脉 · 线': ['叶脉 · 线','เส้นใบ · เส้น','Leaf Veins · Line'], '兽首 · 体': ['兽首 · 体','หัวสัตว์ · มิติ','Beast Head · Volume'], '团寿 · 空': ['团寿 · 空','ลายอายุยืนวงกลม · ช่องโปร่ง','Round Longevity Motif · Openwork'], '凤羽 · 层': ['凤羽 · 层','ขนนกฟีนิกซ์ · ชั้น','Phoenix Feathers · Layers'],
    '场景、人物与叙事': ['场景、人物与叙事','ฉาก บุคคล และการเล่าเรื่อง','Scenes, Figures and Narratives'], '禽鸟、走兽与祥瑞': ['禽鸟、走兽与祥瑞','นก สัตว์บก และสัญลักษณ์มงคล','Birds, Beasts and Auspicious Symbols'], '花卉、卷草与几何': ['花卉、卷草与几何','ดอกไม้ ลายเถา และเรขาคณิต','Flowers, Scrollwork and Geometry'], '牡丹卷叶': ['牡丹卷叶','ดอกโบตั๋นและใบม้วน','Peony and Curled Leaves'], '蝙蝠团寿': ['蝙蝠团寿','ค้างคาวและลายอายุยืนวงกลม','Bat and Round Longevity Motif'], '凤鸟花卉': ['凤鸟花卉','ฟีนิกซ์และดอกไม้','Phoenix and Flowers'], '看题材，也看组合': ['看题材，也看组合','พิจารณาทั้งหัวข้อและการจัดองค์ประกอบ','Look at Both Themes and Combinations'], '放大看': ['放大看','ชมรายละเอียด','Look Closer'],
    '从图像到组合': ['从图像到组合','จากภาพเดี่ยวสู่การจัดองค์ประกอบ','From Images to Combinations'], '团寿与蝙蝠同框：常见的“福寿”表达': ['团寿与蝙蝠同框：常见的“福寿”表达','ลายอายุยืนวงกลมร่วมกับค้างคาว: การสื่อความหมาย “โชคลาภและอายุยืน” ที่พบได้บ่อย','Round longevity motif with bats: a common expression of “fortune and longevity”'], '花与鸟相映：需结合整件作品判断含义': ['花与鸟相映：需结合整件作品判断含义','ดอกไม้และนกปรากฏร่วมกัน: ต้องพิจารณาความหมายจากผลงานทั้งชิ้น','Flowers and birds together: interpret the meaning in the context of the entire work'],
    '插图：人物场景（设计示意）': ['插图：人物场景（设计示意）','ภาพประกอบ: ฉากบุคคล (แนวคิดการออกแบบ)','Illustration: Figure Scene (Concept)'], '细读四处': ['细读四处','อ่านรายละเอียด 4 จุด','Study Four Details'], '衣纹': ['衣纹','ลายเสื้อผ้า','Clothing Folds'], '屋檐': ['屋檐','ชายคา','Eaves'], '树木': ['树木','ต้นไม้','Trees'], '陈设': ['陈设','เครื่องเรือนและสิ่งจัดวาง','Furnishings'],
    '檐下层叠：重复的构件形成纵深': ['檐下层叠：重复的构件形成纵深','ชั้นองค์ประกอบใต้ชายคา: การซ้ำของชิ้นส่วนสร้างมิติความลึก','Layering Under the Eaves: Repeated Elements Create Depth'], '柱头兽饰：结构交接处的视觉焦点': ['柱头兽饰：结构交接处的视觉焦点','ลายสัตว์ประดับหัวเสา: จุดเด่นทางสายตาบริเวณรอยต่อโครงสร้าง','Pillar Animal Carvings: A Visual Focus at Structural Junctions'],
    'No.1　凤鸟花卉雕板': ['No.1　凤鸟花卉雕板','No.1 งานแกะสลักลายฟีนิกซ์และดอกไม้','No. 1 Phoenix and Floral Carved Panel'], 'No.2　人物叙事雕板': ['No.2　人物叙事雕板','No.2 งานแกะสลักเรื่องราวของบุคคล','No. 2 Narrative Relief Panels'], 'No.3　花鸟透雕': ['No.3　花鸟透雕','No.3 งานแกะฉลุลายดอกไม้และนก','No. 3 Openwork Flowers and Birds'], 'No.4　柱头兽饰': ['No.4　柱头兽饰',' ลายสัตว์ประดับหัวเสา','No. 4 Pillar Animal Carvingst'],
    '人物、传统故事': ['人物、传统故事','ตัวละครและเรื่องราวดั้งเดิม','Figures and Traditional Stories'],
    '人物神态、服饰纹理与人物之间的互动': ['人物神态、服饰纹理与人物之间的互动','สีหน้า เครื่องแต่งกาย และปฏิสัมพันธ์ระหว่างตัวละคร','Expressions, clothing textures, and interactions between figures'],
    '人物位于前景，建筑与花木构成背景': ['人物位于前景，建筑与花木构成背景','ตัวละครอยู่ด้านหน้า โดยมีอาคารและต้นไม้เป็นฉากหลัง','Figures in the foreground, with buildings and plants in the background'],
   '深浮雕、人物细节刻画': ['深浮雕、人物细节刻画','งานแกะสลักนูนลึกและรายละเอียดตัวละคร','Deep relief and detailed figure carving'],
   '花卉、鸟类': ['花卉、鸟类','ดอกไม้และนก','Flowers and Birds'],
   '枝叶与鸟羽的细节及镂空技法': ['枝叶与鸟羽的细节及镂空技法','รายละเอียดกิ่งใบและขนนก รวมถึงเทคนิคการแกะสลักฉลุ','Details of branches, leaves, feathers, and openwork techniques'],
   '花枝交错延伸，镂空部分形成虚实对比': ['花枝交错延伸，镂空部分形成虚实对比','กิ่งดอกไม้ไขว้กัน สร้างมิติระหว่างส่วนทึบและส่วนโปร่ง','Intertwining branches create a contrast between solid and open spaces'],
   '透雕、镂空雕刻': ['透雕、镂空雕刻','การแกะสลักฉลุโปร่ง','Openwork carving'],

'瑞兽、卷云纹': ['瑞兽、卷云纹','สัตว์มงคลและลายเมฆม้วน','Auspicious Beasts and Cloud Motifs'],
'兽首造型、卷曲线条与立体雕刻细节': ['兽首造型、卷曲线条与立体雕刻细节','รูปหัวสัตว์มงคล เส้นสายโค้งม้วน และรายละเอียดงานแกะสลักสามมิติ','Beast-head forms, curved lines, and 3D carving details'],
'位于建筑柱头与梁架连接处': ['位于建筑柱头与梁架连接处','ตั้งอยู่บริเวณจุดเชื่อมต่อระหว่างหัวเสากับโครงคาน','Located at the junction of the column head and beam frame'],
'圆雕、立体雕刻': ['圆雕、立体雕刻','การแกะสลักลอยตัวและสามมิติ','Sculptural and three-dimensional carving'],

    '徽州木雕数字博物馆': ['徽州木雕数字博物馆','พิพิธภัณฑ์ดิจิทัลศิลปะแกะสลักไม้ฮุยโจว','Huizhou Woodcarving Digital Museum'],
    'Language': ['Language','ภาษา','Language'], '版权所有 © 2026 明金荣': ['版权所有 © 2026 明金荣','สงวนลิขสิทธิ์ © 2026 นายกัญจน์ธนัช อนันต์ธนชัยกุล','Copyright © 2026 Kantanat Anantanachaikul']
  });


  Object.assign(dict, {
    '搜索作品名称或题材': ['搜索作品名称或题材','ค้นหาชื่อผลงานหรือหัวข้อ','Search artwork titles or themes'],
    '回答正确！做得很好。': ['回答正确！做得很好。','ตอบถูกต้อง! ทำได้ดีมาก','Correct! Well done.'],
    '回答不正确。': ['回答不正确。','คำตอบยังไม่ถูกต้อง','That answer is not correct.'],
    '请再试一次。': ['请再试一次。','ลองอีกครั้งนะ','Please try again.'],
    '正确答案：凤凰（凤鸟）。': ['正确答案：凤凰（凤鸟）。','คำตอบที่ถูกต้อง: ฟีนิกซ์','Correct answer: the phoenix.'],
    '正确答案：通过不同深度、深浅变化的雕刻表现层次感。': ['正确答案：通过不同深度、深浅变化的雕刻表现层次感。','คำตอบที่ถูกต้อง: ใช้การแกะสลักที่มีระดับความลึกแตกต่างกันเพื่อสร้างมิติ','Correct answer: different carving depths create a sense of layers.'],
    '正确答案：精细的花纹、线条与羽毛刻画。': ['正确答案：精细的花纹、线条与羽毛刻画。','คำตอบที่ถูกต้อง: ลวดลาย เส้นสาย และรายละเอียดของขนนกที่ประณีต','Correct answer: fine patterns, lines and feather details.']
  });


  Object.assign(dict, {
    '雕刻美术馆': ['雕刻美术馆','พิพิธภัณฑ์งานแกะสลัก','Carving Art Museum'],
    '枝头栖鸟': ['枝头栖鸟','นกเกาะกิ่งไม้','Bird on a Branch'],
    '人物场景': ['人物场景','ฉากบุคคล','Figure Scene'],
    '凤鸟层叠': ['凤鸟层叠','ฟีนิกซ์ซ้อนชั้น','Layered Phoenix'],
    '也在读一座房子。': ['也在读一座房子。','ก็เหมือนอ่านเรื่องราวของบ้าน','Is Also Reading a House.'],
    '细节档案': ['细节档案','บันทึกรายละเอียด','Detail Archive'],
    '图 2 禽鸟细节': ['图 2 禽鸟细节','ภาพ 2 รายละเอียดนก','Fig. 2 Bird Details'],
    '图 3 福寿细节': ['图 3 福寿细节','ภาพ 3 ลายโชคลาภและอายุยืน','Fig. 3 Fortune and Longevity'],
    '图 4 人物细节': ['图 4 人物细节','ภาพ 4 รายละเอียดบุคคล','Fig. 4 Figure Details'],
    '家族与传统': ['家族与传统','ตระกูลและประเพณี','Families and Traditions'],
    '审美与日常': ['审美与日常','สุนทรียะในชีวิตประจำวัน','Aesthetics in Daily Life'],
    '艺术价值': ['艺术价值','คุณค่าทางศิลปะ','Artistic Value'],
    '历史价值': ['历史价值','คุณค่าทางประวัติศาสตร์','Historical Value'],
    '当代启发': ['当代启发','แรงบันดาลใจร่วมสมัย','Contemporary Inspiration'],
    '注重构图与层次，通过不同雕刻技法展现丰富的空间美感。': ['注重构图与层次，通过不同雕刻技法展现丰富的空间美感。','เน้นองค์ประกอบและมิติ ถ่ายทอดความงามของพื้นที่ด้วยเทคนิคแกะสลักที่หลากหลาย','Composition and depth create rich spatial beauty through varied carving techniques.'],
    '记录徽州建筑、生活方式与民俗文化，展现地方历史风貌。': ['记录徽州建筑、生活方式与民俗文化，展现地方历史风貌。','บันทึกสถาปัตยกรรม วิถีชีวิต และวัฒนธรรมพื้นถิ่นของฮุยโจว','Documents Huizhou architecture, lifestyles and folk culture.'],
    '体现因材施艺与匠心协作，为现代设计带来灵感。': ['体现因材施艺与匠心协作，为现代设计带来灵感。','สะท้อนการเลือกใช้วัสดุอย่างเหมาะสมและความประณีต เป็นแรงบันดาลใจแก่งานออกแบบ','Shows material-aware craftsmanship and inspires modern design.'],
    '侧面剖面示意': ['侧面剖面示意','ภาพตัดด้านข้าง','Side Section View'],
    '叶脉 · 线': ['叶脉 · 线','เส้นใบ · เส้น','Leaf Veins · Line'],
    '兽首 · 体': ['兽首 · 体','หัวสัตว์ · มิติ','Beast Head · Form'],
    '团寿 · 空': ['团寿 · 空','ลายอายุยืน · ช่องโปร่ง','Longevity Motif · Space'],
    '凤羽 · 层': ['凤羽 · 层','ขนฟีนิกซ์ · ชั้น','Phoenix Feathers · Layers'],
    '传给手。': ['传给手。','สู่รุ่น','Generations'],
    '空间与展陈': ['空间与展陈','พื้นที่และนิทรรศการ','Space & Exhibition'],
    '产品与视觉设计': ['产品与视觉设计','ผลิตภัณฑ์และภาพลักษณ์','Product & Visual Design'],
    '数字化传播': ['数字化传播','สื่อสารผ่านดิจิทัล','Digital Communication'],
    '家具、器物与版式语言。': ['家具、器物与版式语言。','เฟอร์นิเจอร์ ของใช้ และงานจัดวางภาพ','Furniture, objects and visual layouts.'],
    '让细节可以放大、旋转。': ['让细节可以放大、旋转。','ขยายและหมุนชมรายละเอียดได้','Enlarge and rotate details.'],
    '变成一束光。': ['变成一束光。','แปรเป็นลำแสง','Turn it into a beam of light.'],
    '先观察，再抽取规则，最后放进新的使用场景。': ['先观察，再抽取规则，最后放进新的使用场景。','สังเกต จับหลักการ แล้วนำไปใช้ในบริบทใหม่','Observe, identify the principles, then apply them in a new context.']
  });

  var current = 'zh';
  var originalNodes = new WeakMap();
  var originalAttrs = new WeakMap();
  function lookup(s) { var a = dict[s]; return a ? a[LANGS.indexOf(current)] : null; }
  function t(s) { return lookup(s) || s; }
  function translateTextNode(node) {
    if (!originalNodes.has(node)) originalNodes.set(node, node.nodeValue);
    var original = originalNodes.get(node), trimmed = original.trim();
    if (!trimmed) return;
    var translated = current === 'zh' ? original : lookup(trimmed);
    if (translated !== null && translated !== undefined) {
      var lead = original.match(/^\s*/)[0], tail = original.match(/\s*$/)[0];
      node.nodeValue = lead + translated + tail;
    }
  }
  function apply(root) {
    root = root || document.body;
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
    var els = [root].concat(Array.prototype.slice.call(root.querySelectorAll ? root.querySelectorAll('*') : []));
    els.forEach(function (el) {
      ['placeholder','aria-label','title','alt'].forEach(function (attr) {
        if (!el.hasAttribute || !el.hasAttribute(attr)) return;
        var key = el.tagName + '|' + attr;
        var store = originalAttrs.get(el) || {}; if (!(attr in store)) store[attr] = el.getAttribute(attr); originalAttrs.set(el, store);
        var raw = store[attr], val = current === 'zh' ? raw : lookup(raw);
        if (val !== null && val !== undefined) el.setAttribute(attr, val);
      });
    });
  }
  /* Fit translated text to each element's original design width.
     * Clear all previous measurements first so the result does not depend on
     * the order in which elements are processed. */
  function fitTranslatedText(root) {
    var scope = root || document;
    var items = scope.querySelectorAll ? scope.querySelectorAll('.t[data-tw]') : [];

    if (current === 'zh' || window.innerWidth <= 780) {
      Array.prototype.forEach.call(items, function (el) {
        el.style.removeProperty('--hz-fit');
      });
      return;
    }

    /* First pass: restore natural translated sizes before measuring anything. */
    Array.prototype.forEach.call(items, function (el) {
      el.style.removeProperty('--hz-fit');
    });

    /* Second pass: fit each label independently to its authored text width. */
    Array.prototype.forEach.call(items, function (el) {
      var designWidth = parseFloat(el.getAttribute('data-tw'));
      if (!designWidth || !isFinite(designWidth)) return;

      var page = el.closest('.page');
      var scale = page ? (page.getBoundingClientRect().width / 1440) : 1;
      if (!scale || !isFinite(scale)) scale = 1;

      var available = designWidth * scale * 1.05;
      var rect = el.getBoundingClientRect();
      var actual = Math.max(el.scrollWidth || 0, rect.width || 0);

      if (actual > available && actual > 0 && available > 0) {
        var ratio = Math.max(0.60, Math.min(1, available / actual));
        el.style.setProperty('--hz-fit', ratio.toFixed(3));
      }
    });
  }
  var fitQueued = false;
  function queueTextFit() {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(function () {
      fitQueued = false;
      fitTranslatedText(document);
    });
  }

  function setLanguage(lang) {
    if (LANGS.indexOf(lang) < 0) return;
    current = lang;
    try { localStorage.setItem('hz-language', lang); } catch (e) {}
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'th' ? 'th' : 'en';
    if (window.SITE_NAV && document.body) { var pn = +document.body.getAttribute('data-page'); if (document.body.getAttribute('data-mode') === 'all') document.title = t('徽州木雕') + ' · ' + (lang === 'zh' ? '连续浏览' : lang === 'th' ? 'การเข้าชมแบบเลื่อนต่อเนื่อง' : 'Continuous Exhibition'); else if (pn && window.SITE_NAV.pages[pn]) document.title = t(window.SITE_NAV.pages[pn].title) + ' · ' + t('徽州木雕'); }
    apply(document.body);
    queueTextFit();
    document.dispatchEvent(new CustomEvent('hz-language-change', { detail: { language: lang } }));
    updateButtons();
  }
  function updateButtons() {
    document.querySelectorAll('[data-hz-lang]').forEach(function (b) {
      var on = b.getAttribute('data-hz-lang') === current;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function init() {
    try { current = localStorage.getItem('hz-language') || 'zh'; } catch (e) { current = 'zh'; }
    if (LANGS.indexOf(current) < 0) current = 'zh';
    document.documentElement.lang = current === 'zh' ? 'zh-CN' : current === 'th' ? 'th' : 'en';
    if (window.SITE_NAV && document.body) { var pn = +document.body.getAttribute('data-page'); if (document.body.getAttribute('data-mode') === 'all') document.title = t('徽州木雕') + ' · ' + (current === 'zh' ? '连续浏览' : current === 'th' ? 'การเข้าชมแบบเลื่อนต่อเนื่อง' : 'Continuous Exhibition'); else if (pn && window.SITE_NAV.pages[pn]) document.title = t(window.SITE_NAV.pages[pn].title) + ' · ' + t('徽州木雕'); }
    apply(document.body); updateButtons();
    queueTextFit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueTextFit);
    window.addEventListener('resize', queueTextFit);
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-hz-lang]');
      if (b) { e.preventDefault(); setLanguage(b.getAttribute('data-hz-lang')); }
    });
    window.addEventListener('message', function (e) {
      var d = e.data; if (d && d.hz === 1 && d.type === 'language') setLanguage(d.language);
    });
    if (window.MutationObserver && document.body) {
      var mo = new MutationObserver(function (records) {
        records.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.nodeType === 3) translateTextNode(n); else if (n.nodeType === 1) apply(n); }); });
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }
  window.HZ_I18N = { t: t, apply: apply, setLanguage: setLanguage, getLanguage: function () { return current; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
