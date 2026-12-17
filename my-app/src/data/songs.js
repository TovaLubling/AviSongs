import trampLyrics from './lyrics/tramp.js'
import { findAudio, findCover, findSheet, findVideo } from './songFiles.js'

// להוספת שיר: שמים את הקובץ בתיקייה songs ומוסיפים כאן שורה.
// color הוא אחד הצבעים שב-styles/colors.css, ו-alias הוא שם נוסף לחיפוש.
const songList = [
  { id: 'no-shtus', title: 'אברהם פריד - בלי שטות', alias: 'No Shtus', file: 'noShtus.mp3', color: 'peach', videoName: 'No-Shtus-_-Avraham-Fried' },
  { id: 'tramp', title: 'שמחה פרידמן ושי וינר - ילד טרמפולינה', alias: 'Tramp Trampoline', file: 'tramp.mp3', color: 'blue', videoName: 'Simche Friedman and Shai Weiner - Trampoline kid', lyrics: trampLyrics },
  { id: 'army', title: 'ילדי TYH - הצבא של השם', alias: "Hashem's Army TYH Boys", file: 'army.mp3', color: 'mint' },
  { id: 'ata-kell', title: 'מקהלת מיאמי - אתה קל', alias: 'Ata Kell Atoh Kail', file: 'ataKell.mp3', color: 'lilac' },
  { id: 'look-at-the-sky', title: 'שמוליק סוכות - תסתכל לשמים', alias: 'Look at the Sky', file: 'lookAtTheSky.mp3', color: 'lemon' },
  { id: 'ein-li-milvadecha', title: 'ישי ריבו - אין לי מלבדך', file: 'ישי ריבו - אין לי מלבדך.mp3', color: 'rose' },
  { id: 'lo-lefached', title: 'לא לפחד', file: 'לא לפחד.mp3', color: 'aqua' },
  { id: 'medaleg-al-heharim', title: "לוי פלקוביץ' & שמחה אברמצ'יק - מדלג על ההרים", file: "לוי פלקוביץ' & שמחה אברמצ'יק - מדלג על ההרים.mp3", color: 'lime' },
  { id: 'lech-lech', title: 'לך לך', file: 'לך לך.mp3', color: 'violet' },
  { id: 'nekuda-tova', title: 'דניאל אלישע ושוקי סלומון - נקודה טובה', file: 'nekuda-tova.mp3', color: 'peach' },
  { id: 'yishtabach-hamelech', title: 'אבי אילסון - ישתבח המלך', file: 'yishtabach-hamelech.mp3', color: 'blue' },
  { id: 'beat-yehudi', title: 'פיני איינהורן ויוחנן אורי - מחרוזת ביט יהודי', file: 'beat-yehudi.mp3', color: 'mint' },
  { id: 'choshev-al-yerushalayim', title: 'נפתלי קמפה - חושב על ירושלים', file: 'choshev-al-yerushalayim.mp3', color: 'lilac' },
  { id: 'ma-enosh', title: 'משה מנדלוביץ ונפתלי קמפה - מה אנוש', file: 'ma-enosh.mp3', color: 'lemon' },
  { id: 'baal-habira', title: 'נפתלי קמפה - בעל הבירה', file: 'baal-habira.mp3', color: 'rose' },
  { id: 'lichsheyafutzu', title: 'נפתלי קמפה - לכשיפוצו', file: 'lichsheyafutzu.mp3', color: 'aqua' },
  { id: 'invei-hagefen', title: 'מוישי פרסברגר ויוחנן אורי - ענבי הגפן', alias: 'Invei Hagefen', file: 'invei-hagefen.mp3', color: 'lime' },
  { id: 'feel-the-ohr', title: 'ילדי TYH - להרגיש את האור', alias: 'Feel The Ohr TYH Boys', file: 'feel-the-ohr.mp3', color: 'violet' },
  { id: 'chanukah-days', title: 'ילדי TYH ואפיקו.מן - ימי חנוכה', alias: 'Chanukah Days TYH Boys', file: 'chanukah-days.mp3', color: 'peach' },
  { id: 'billionaire', title: 'ילדי TYH - מיליארדר', alias: 'Billionaire TYH Boys', file: 'billionaire.mp3', color: 'blue' },
  { id: 'finish-line', title: 'ילדי TYH - קו הסיום', alias: 'Finish Line TYH Boys', file: 'finish-line.mp3', color: 'mint' },
  { id: 'jungle', title: "מנדי וורטש וילדי TYH - ג'ונגל", alias: 'Jungle TYH Boys', file: 'jungle.mp3', color: 'lilac' },
  { id: 'stars', title: 'ילדי TYH - כוכבים', alias: 'Stars Little Bardichevers TYH Boys', file: 'stars.mp3', color: 'lemon' },
  { id: 'shechina-beineihem', title: 'איציק דדיה ובערי וובער - שכינה ביניהם', file: 'shechina-beineihem.mp3', color: 'peach' },
  { id: 'mechuvan-gavoah', title: 'יונתן שינפלד - מכוון גבוה', file: 'mechuvan-gavoah.mp3', color: 'blue' },
  { id: 'vetehi-simcha', title: 'אבי לרנר - ותהי שמחה', file: 'vetehi-simcha.mp3', color: 'mint' },
  { id: 'vehaarev-na', title: 'ברוך לוין ובני פרידמן - והערב נא', file: 'vehaarev-na.mp3', color: 'lilac' },
  { id: 'anachnu-echad', title: 'ברוך לוין - אנחנו אחד', alias: 'We Are One', file: 'anachnu-echad.mp3', color: 'lemon' },
  { id: 'taane-li', title: "ישראל ג'רופי - תענה לי", file: 'taane-li.mp3', color: 'rose' },
  { id: 'yom-hadin', title: 'נמואל הרוש ומוטי ויזל - יום הדין', file: 'yom-hadin.mp3', color: 'aqua' },
  { id: 'yossele-kamtzan', title: "שלום למר - יוסל'ה קמצן קדוש", file: 'yossele-kamtzan.mp3', color: 'lime' },
  { id: 'abba-tov', title: 'שמוליק סוכות - אבא טוב', file: 'abba-tov.mp3', color: 'violet' },
  { id: 'hitoreri', title: 'שמוליק סוכות - התעוררי', file: 'hitoreri.mp3', color: 'peach' },
  { id: 'shebeshiflenu', title: 'שמחה פרידמן ושרולי ברונכר - שבשפלנו', file: 'shebeshiflenu.mp3', color: 'blue' },
  { id: 'shuvu-elai', title: 'שרולי ברונכר ואברומי ויינברג - שובו אליי', file: 'shuvu-elai.mp3', color: 'mint' },
  { id: 'yerushalayim-sheli', title: 'שרולי ברונכר ודוד בן ארזה - ירושלים שלי', file: 'yerushalayim-sheli.mp3', color: 'lilac' },
  { id: 'sameach', title: 'שמחה ליינר - שמח', file: 'sameach.mp3', color: 'lemon' },
  { id: 'baze-habayit', title: 'נמואל ויידל - בזה הבית', file: 'baze-habayit.mp3', color: 'rose' },
  { id: 'hallelu', title: 'אורי דוידי - הללו', file: 'hallelu.mp3', color: 'aqua' },
  { id: 'hachupah', title: 'שמוליק סוכות ואהרלה נחשוני - החופה', file: 'hachupah.mp3', color: 'lilac' },
  { id: 'hakadosh-baruch-hu-iti', title: 'שמוליק סוכות - הקב"ה איתי', file: 'hakadosh-baruch-hu-iti.mp3', color: 'lemon' },
  { id: 'slichot', title: 'שמוליק סוכות - סליחות', file: 'slichot.mp3', color: 'rose' },
  { id: 'am-yafe', title: 'שמוליק סוכות - עם יפה', file: 'am-yafe.mp3', color: 'aqua' },
  { id: 'reb-aharon-hagadol', title: "שמוליק סוכות - ר' אהרן הגדול", file: 'reb-aharon-hagadol.mp3', color: 'lime' },
  { id: 'kumzitz', title: 'שמוליק סוכות - קומזיץ', file: 'kumzitz.mp3', color: 'violet' },
  { id: 'chupah', title: 'שמוליק סוכות - חופה', file: 'chupah.mp3', color: 'peach' },
]

const songs = songList.map((song) => ({
  ...song,
  audio: findAudio(song.file),
  cover: findCover(song.id),
  video: findVideo(song.id) ?? findVideo(song.videoName),
  sheet: findSheet(song.id),
}))

export default songs
