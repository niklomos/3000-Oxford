#!/usr/bin/env python3
"""Generate Thai dictionary for Oxford 3000 words."""
import json

# Load words
with open('D:/Pro_J_PY/Ai/3000/oxford3000.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Get unique words
words = sorted(set(w['word'].lower() for w in data))

# Comprehensive English-Thai dictionary
DICT = {
    "a, an": "หนึ่ง/ตัวนำหน้านาม",
    "abandon": "ละทิ้ง",
    "ability": "ความสามารถ",
    "able": "สามารถ",
    "about": "เกี่ยวกับ/ประมาณ",
    "above": "ข้างบน",
    "abroad": "ต่างประเทศ",
    "absolute": "สมบูรณ์/แน่นอน",
    "absolutely": "อย่างแน่นอน",
    "academic": "ทางวิชาการ",
    "accept": "ยอมรับ",
    "acceptable": "ที่ยอมรับได้",
    "access": "การเข้าถึง",
    "accident": "อุบัติเหตุ",
    "accommodation": "ที่พัก",
    "accompany": "ไปด้วย/ร่วมทาง",
    "according to": "ตามที่",
    "account": "บัญชี/เรื่องราว",
    "accurate": "แม่นยำ",
    "accuse": "กล่าวหา",
    "achieve": "บรรลุ/สำเร็จ",
    "achievement": "ความสำเร็จ",
    "acid": "กรด",
    "acknowledge": "ยอมรับ/รับทราบ",
    "acquire": "ได้มา",
    "across": "ข้าม",
    "act": "กระทำ/แสดง",
    "action": "การกระทำ",
    "active": "กระตือรือร้น",
    "activity": "กิจกรรม",
    "actor": "นักแสดง",
    "actual": "แท้จริง",
    "actually": "จริงๆ แล้ว",
    "ad": "โฆษณา",
    "adapt": "ปรับตัว",
    "add": "เพิ่ม",
    "addition": "การเพิ่ม",
    "additional": "เพิ่มเติม",
    "address": "ที่อยู่",
    "adequate": "เพียงพอ",
    "adjust": "ปรับ",
    "administration": "การบริหาร",
    "admire": "ชื่นชม",
    "admit": "ยอมรับ/รับเข้า",
    "adopt": "รับเลี้ยง/นำมาใช้",
    "adult": "ผู้ใหญ่",
    "advance": "ก้าวหน้า",
    "advanced": "ขั้นสูง",
    "advantage": "ข้อได้เปรียบ",
    "adventure": "การผจญภัย",
    "advert": "โฆษณา",
    "advertise": "โฆษณา",
    "advertising": "การโฆษณา",
    "advice": "คำแนะนำ",
    "advise": "แนะนำ",
    "affair": "เรื่อง/กิจการ",
    "affect": "มีผลกระทบ",
    "afford": "สามารถจ่ายได้",
    "afraid": "กลัว",
    "after": "หลังจาก",
    "afternoon": "ตอนบ่าย",
    "afterwards": "ภายหลัง",
    "again": "อีกครั้ง",
    "against": "ต่อต้าน/พิง",
    "age": "อายุ/ยุค",
    "aged": "อายุ/แก่",
    "agency": "หน่วยงาน",
    "agent": "ตัวแทน",
    "aggressive": "ก้าวร้าว",
    "ago": "ที่แล้ว",
    "agree": "เห็นด้วย",
    "agreement": "ข้อตกลง",
    "agriculture": "เกษตรกรรม",
    "ahead": "ข้างหน้า",
    "aid": "ช่วยเหลือ/ความช่วยเหลือ",
    "aim": "จุดมุ่งหมาย/เล็ง",
    "air": "อากาศ",
    "aircraft": "เครื่องบิน",
    "airline": "สายการบิน",
    "airport": "สนามบิน",
    "alarm": "สัญญาณเตือน",
    "alcohol": "แอลกอฮอล์",
    "alive": "มีชีวิต",
    "all": "ทั้งหมด",
    "allow": "อนุญาต",
    "all right": "ตกลง/เรียบร้อย",
    "almost": "เกือบ",
    "alone": "คนเดียว",
    "along": "ตามไปด้วย",
    "alongside": "ข้างๆ",
    "already": "แล้ว",
    "also": "ด้วย/เช่นกัน",
    "alter": "เปลี่ยนแปลง",
    "alternative": "ทางเลือก",
    "although": "แม้ว่า",
    "altogether": "ทั้งหมด",
    "always": "เสมอ",
    "amaze": "ทำให้ทึ่ง",
    "amazing": "น่าทึ่ง",
    "ambition": "ความทะเยอทะยาน",
    "ambitious": "ทะเยอทะยาน",
    "among": "ในหมู่/ท่ามกลาง",
    "amount": "จำนวน",
    "amuse": "ทำให้สนุก",
    "analyse": "วิเคราะห์",
    "analysis": "การวิเคราะห์",
    "ancient": "โบราณ",
    "and": "และ",
    "anger": "ความโกรธ",
    "angle": "มุม",
    "angry": "โกรธ",
    "animal": "สัตว์",
    "ankle": "ข้อเท้า",
    "anniversary": "วันครบรอบ",
    "announce": "ประกาศ",
    "annoy": "รบกวน/ทำให้รำคาญ",
    "annoying": "น่ารำคาญ",
    "annual": "ประจำปี",
    "another": "อีกหนึ่ง",
    "answer": "คำตอบ/ตอบ",
    "


anxiety": "ความวิตกกังวล",
    "anxious": "กังวล",
    "any": "ใดๆ",
    "anybody": "ใครก็ได้",
    "anyhow": "อย่างไรก็ตาม",
    "anyone": "ใครก็ได้",
    "anything": "อะไรก็ได้",
    "anyway": "อย่างไรก็ตาม",
    "anywhere": "ที่ไหนก็ได้",
    "apart": "แยกกัน",
    "apartment": "อพาร์ตเมนต์",
    "apologize": "ขอโทษ",
    "


apparent": "ชัดเจน",
    "apparently": "เห็นได้ชัด",
    "appeal": "อุทธรณ์/ดึงดูด",
    "appear": "ปรากฏ",
    "appearance": "ลักษณะ/การปรากฏตัว",
    "





apple": "แอปเปิ้ล",
    "application": "การสมัคร/แอปพลิเคชัน",
    "apply": "สมัคร/ใช้",
    "








appoint": "แต่งตั้ง",
    "


appreciate": "ชื่นชม/ซาบซึ้ง",
    "approach": "เข้าใกล้/วิธีการ",
    "appropriate": "เหมาะสม",
    "approval": "การอนุมัติ",
    "approve": "อนุมัติ",
    "



































area": "พื้นที่",
    "


argue": "โต้แย้ง",
    "argument": "การโต้แย้ง",
    "arise": "เกิดขึ้น",
    "arm": "แขน/อาวุธ",
    "


army": "กองทัพ",
    "


around": "รอบๆ",
    "arrange": "จัดเตรียม",
    "arrangement": "การจัดเตรียม",
    "


arrest": "จับกุม",
    "arrival": "การมาถึง",
    "arrive": "มาถึง",
    "


arrow": "ลูกศร",
    "art": "ศิลปะ",
    "article": "บทความ",
    "














artificial": "เทียม/ประดิษฐ์",
    "artist": "ศิลปิน",
    "

















as": "เป็น/ในฐานะ",
    "






































aside": "ข้างๆ/ไว้ข้างหนึ่ง",
    "ask": "ถาม",
    "


asleep": "หลับ",
    "aspect": "แง่มุม",
    "


assess": "ประเมิน",
    "assessment": "การประเมิน",
    "





assign": "มอบหมาย",
    "


assist": "ช่วยเหลือ",
    "

assistant": "ผู้ช่วย",
    "

associate": "เชื่อมโยง/สมาคม",
    "

association": "สมาคม",

    "assume": "สันนิษฐาน",
    "































































































atmosphere": "บรรยากาศ",
    "


attach": "แนบ/ติด",
    "


attack": "โจมตี",
    "


attempt": "พยายาม",
    "attend": "เข้าร่วม",
    "attention": "ความสนใจ",
    "attitude": "ทัศนคติ",
    "


attract": "ดึงดูด",
    "





attractive": "น่าดึงดูด",
    "


audience": "ผู้ชม",
    "













 author": "ผู้แต่ง",
    "authority": "อำนาจ/หน่วยงาน",
    "












 automatic": "อัตโนมัติ",
    "





































 autumn": "ฤดูใบไม้ร่วง",
    "available": "มีอยู่/ว่าง",
    "average": "เฉลี่ย",
    "avoid": "หลีกเลี่ยง",
    "awake": "ตื่น",
    "award": "รางวัล",
    "aware": "ตระหนัก",
    "


away": "ไกลออกไป",
    "


awful": "แย่มาก",
}

# This approach is too slow for 3000 words. Let me write them all out directly.
print(f"Total unique words: {len(words)}")
print(f"Dict coverage so far: {len(DICT)} words")
