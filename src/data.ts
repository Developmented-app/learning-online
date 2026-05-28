import { Course, Review, ChatMessage } from './types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'វគ្គសិក្សាអភិវឌ្ឍន៍វេបសាយពេញលេញពីសូន្យជាមួយ React & NestJS',
    shortDescription: 'ស្វែងយល់ពីរបៀបបង្កើត Full-Stack Website ប្រកបដោយវិជ្ជាជីវៈខ្ពស់ ជាមួយ React, Tailwind CSS និង NestJS ចាប់ពីការរចនា រហូតដល់ការដាក់ឱ្យដំណើរការ។',
    description: `វគ្គសិក្សាកម្រិតពេញលេញ (Full-Stack Web Development) នេះត្រូវបានបង្កើតឡើងសម្រាប់អ្នកដែលចង់ក្លាយខ្លួនជាអ្នកអភិវឌ្ឍន៍វេបសាយអាជីព។ អ្នកនឹងសិក្សាលម្អិតអំពី Frontend ជាមួយ ReactJS និង backend super fast ជាមួយ NestJS (NodeJS)។

មេរៀននីមួយៗរួមបញ្ចូលទាំងការអនុវត្តគម្រោងផ្ទាល់ស្តែង (Real-world Projects) ដើម្បីជួយឱ្យអ្នកយល់ច្បាស់ពីលំហូរការងារ និងការរួមបញ្ជូលគ្នាជាមួយ Database (PostgreSQL)។

អ្វីដែលអ្នកនឹងទទួលបានពីវគ្គសិក្សានេះ៖
• យល់ដឹងស៊ីជម្រៅពី React Components, Hooks, State, និង context API
• ការរចនា UI ស្អាតៗ និងរហ័សទាន់ចិត្តជាមួយ Tailwind CSS
• ការកសាង API ជាមួយ NestJS (Authentication, Authorization, Validation)
• ការប្រើប្រាស់ Database Migration និង Deploy ទៅកាន់ Cloud Hosting Linux`,
    instructorId: 'inst-1',
    instructorName: 'លោកគ្រូ សុខ ជា',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    category: 'អភិវឌ្ឍន៍វេបសាយ (Web Development)',
    level: 'Intermediate',
    price: 49.99,
    rating: 4.8,
    reviewsCount: 124,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    studentsCount: 1420,
    isPublished: true,
    createdAt: '2026-01-15T08:30:00Z',
    modules: [
      {
        id: 'c1-m1',
        title: 'មេរៀនទី១៖ ការណែនាំ និងការបង្កើតបរិស្ថានការងារ (Introduction & Setup)',
        lessons: [
          {
            id: 'c1-m1-l1',
            title: '១.១ ការណែនាំអំពីវគ្គសិក្សា និងគោលដៅចុងក្រោយ',
            duration: '08:45',
            content: 'សូមស្វាគមន៍មកកាន់វគ្គសិក្សាអភិវឌ្ឍន៍វេបសាយពេញលេញ! ក្នុងវីដេអូនេះ យើងនឹងពិភាក្សាអំពីអ្វីដែលអ្នកនឹងត្រូវរៀន និងលទ្ធផលចុងក្រោយដែលអ្នកអាចបង្កើតបានបន្ទាប់ពីបញ្ចប់វគ្គសិក្សានេះ។'
          },
          {
            id: 'c1-m1-l2',
            title: '១.២ ការតម្លើង Node.js, VS Code និង Extension សំខាន់ៗ',
            duration: '12:20',
            content: 'យើងនឹងណែនាំពីរបៀបតម្លើង Node.js (LTS), Visual Studio Code និង extension សំខាន់ៗដូចជា Prettier, ESLint, Tailwind CSS IntelliSense ដើម្បីឱ្យការសរសេរកូដកាន់តែរហ័ស និងមានរបៀបរៀបរយ។'
          }
        ]
      },
      {
        id: 'c1-m2',
        title: 'មេរៀនទី២៖ មូលដ្ឋានគ្រឹះនៃ React & Modern Javascript (ES6+)',
        lessons: [
          {
            id: 'c1-m2-l1',
            title: '២.១ អ្វីទៅជា Components, JSX, និង Props?',
            duration: '18:50',
            content: 'សិក្សាអំពីការបំបែក UI ទៅជាបំណែកតូចៗដែលហៅថា Components ការប្រើប្រាស់ JSX សរសេរកូដ HTML ក្នុង Javascript និងការបញ្ជូនទិន្នន័យតាមរយៈ Props។'
          },
          {
            id: 'c1-m2-l2',
            title: '២.២ ការប្រើប្រាស់ State ជាមួយ useState Hook',
            duration: '22:15',
            content: 'ស្វែងយល់ស៊ីជម្រៅពី State ក្នុង React។ រៀនបង្កើតកម្មវិធីរាប់លេខ (Counter App) និងការគ្រប់គ្រង dynamic behaviors ក្នុងទំព័រវេបសាយ។'
          },
          {
            id: 'c1-m2-l3',
            title: '២.៣ កិច្ចការផ្ទះ៖ បង្កើតកម្មវិធីគ្រប់គ្រងកិច្ចការប្រចាំថ្ងៃ (Todo App)',
            duration: '15:10',
            content: 'ដល់ពេលអនុវត្តហើយ! ចូរប្រើប្រាស់ចំណេះដឹងពីមេរៀនមុនមកបង្កើត Todo App ដោយខ្លួនឯង ព្រមទាំងមានប៊ូតុងលុប និងកែសម្រួល។'
          }
        ]
      },
      {
        id: 'c1-m3',
        title: 'មេរៀនទី៣៖ ការភ្ជាប់ទំនាក់ទំនងជាមួយ Backend API',
        lessons: [
          {
            id: 'c1-m3-l1',
            title: '៣.១ មូលដ្ឋានគ្រឹះអំពី API និង HTTP Methods',
            duration: '14:35',
            content: 'ស្វែងយល់អំពី HTTP requests (GET, POST, PUT, DELETE) និងរបៀបដែល client និង server ធ្វើការទំនាក់ទំនងគ្នាទៅវិញទៅមកក្នុងសម័យបច្ចុប្បន្ន។'
          },
          {
            id: 'c1-m3-l2',
            title: '៣.២ ការប្រើប្រាស់ useEffect Hook និង Fetch/Axios API',
            duration: '25:40',
            content: 'មេរៀនដ៏សំខាន់៖ របៀបទាញយកទិន្នន័យពីខាងក្រៅ (External API) មកបង្ហាញលើ React app ដោយប្រើប្រាស់ useEffect Hook និងបណ្ណាល័យ Axios។'
          }
        ]
      }
    ]
  },
  {
    id: 'course-2',
    title: 'មូលដ្ឋានគ្រឹះការរចនា UI/UX និងការប្រើប្រាស់ Figma សម្រាប់អ្នកផ្តើមដំបូង',
    shortDescription: 'រៀនពីទ្រឹស្តីរចនាចំណុចប្រទាក់អ្នកប្រើប្រាស់ (UI) និងបទពិសោធន៍អ្នកប្រើប្រាស់ (UX) ព្រមទាំងការគូរ prototype ជាក់ស្តែងក្នុងកម្មវិធី Figma។',
    description: `តើអ្នកចង់សិក្សាពីរបៀបបង្កើត App ឬវេបសាយដែលមានទម្រង់ទាក់ទាញ និងងាយស្រួលប្រើប្រាស់ដែរឬទេ? វគ្គសិក្សានេះនឹងបង្រៀនអ្នកតាំងពីទ្រឹស្តីនៃការគិត (UX Mindset) រហូតដល់ការអនុវត្តការគូររចនាផ្លូវការដោយប្រើប្រាស់ Figma។

សាកសមបំផុតសម្រាប់៖
• អ្នករចនាក្រាហ្វិក (Graphic Designers) ដែលចង់ប្តូរមកខាងបច្ចេកវិទ្យា
• Developers ដែលចង់បង្កើនការយល់ដឹងពីការរចនាដើម្បីកូដបានស្អាតជាងមុន
• សិស្សានុសិស្ស ឬបុគ្គលទូទៅដែលចង់ស្វែងយល់វិស័យ UI/UX

កម្មវិធីសិក្សាលម្អិត៖
- តើអ្វីទៅជា UI និង UX? ខុសគ្នាយ៉ាងដូចម្តេច?
- ការយល់ដឹងអំពី Color Theory, Typography, និង Visual Hierarchy
- ការប្រើប្រាស់ Figma (Frames, Shapes, Auto-layout, Components)
- ការបង្កើត Interactive Prototypes សាកល្បងមុននឹងកូដ`,
    instructorId: 'inst-2',
    instructorName: 'អ្នកគ្រូ សុវណ្ណារី ម៉ៅ',
    instructorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    category: 'រចនាប្លង់ (Graphic Design)',
    level: 'Beginner',
    price: 29.99,
    rating: 4.9,
    reviewsCount: 88,
    thumbnail: 'https://images.unsplash.com/photo-1561070791-26c113006238?w=600&auto=format&fit=crop&q=80',
    studentsCount: 940,
    isPublished: true,
    createdAt: '2026-02-10T10:00:00Z',
    modules: [
      {
        id: 'c2-m1',
        title: 'មេរៀនទី១៖ ការយល់ដឹងអំពី UX Design និងលំហូរការងារ',
        lessons: [
          {
            id: 'c2-m1-l1',
            title: '១.១ សារៈសំខាន់នៃ UX Design ក្នុងសម័យឌីជីថល',
            duration: '11:05',
            content: 'ស្វែងយល់ពីមូលហេតុដែលក្រុមហ៊ុនធំៗផ្តោតលើភាពងាយស្រួលរបស់អ្នកប្រើប្រាស់ និងរបៀបដែល UX ប៉ះពាល់ដល់ការលក់ផលិតផលបច្ចេកវិទ្យា។'
          },
          {
            id: 'c2-m1-l2',
            title: '១.២ ការសរសេរ User Persona និង User Journey Journey Map',
            duration: '16:45',
            content: 'របៀបបង្កើតប្រវត្តិអ្នកប្រើប្រាស់សិប្បនិមិត្ត (Persona) ដើម្បីយល់ពីតម្រូវការ ចិត្តសាស្ត្រ និងបញ្ហារបស់ពួកគេ និងវិធីដោះស្រាយតាមការរចនា។'
          }
        ]
      },
      {
        id: 'c2-m2',
        title: 'មេរៀនទី២៖ ក្លាយជាអ្នកជំនាញ Figma (Figma Mastery)',
        lessons: [
          {
            id: 'c2-m2-l1',
            title: '២.១ ការណែនាំអំពី Interface និង tools របស់ Figma',
            duration: '14:20',
            content: 'ការរៀបចំស្វែងយល់ប៊ូតុងសំខាន់ៗ របៀបបង្កើត Frame ការគូរ Shape និងការរៀបចំ Workspace ឱ្យមានប្រសិទ្ធភាព។'
          },
          {
            id: 'c2-m2-l2',
            title: '២.២ អាថ៌កំបាំងនៃ Auto-layout និងការរៀបចំ Responsive Design',
            duration: '26:30',
            content: 'រៀនពី Auto-layout ដែលជាមុខងារខ្លាំងបំផុតរបស់ Figma សម្រាប់បង្កើត UI កាត និងប៊ូតុងដែលយឺតយារបានតាមទំហំអេក្រង់ទូរស័ព្ទ ឬកុំព្យូទ័រ។'
          }
        ]
      }
    ]
  },
  {
    id: 'course-3',
    title: 'ជំនាញទំនាក់ទំនងភាសាអង់គ្លេសសម្រាប់ពាណិជ្ជកម្ម និងការងារការិយាល័យ',
    shortDescription: 'ពង្រឹងសមត្ថភាពនិយាយ សរសេរអ៊ីមែល និងធ្វើបទបង្ហាញជាភាសាអង់គ្លេសប្រកបដោយទំនុកចិត្តខ្ពស់ និងភាពរលូននៅក្នុងបរិស្ថានការងារទំនើប។',
    description: `តើអ្នកចង់និយាយភាសាអង់គ្លេសបានរលូន និងមានឥទ្ធិពលក្នុងកិច្ចប្រជុំការងារមែនទេ? វគ្គសិក្សានេះរៀបចំឡើងជាពិសេសសម្រាប់បុគ្គលិកក្រុមហ៊ុន សហគ្រិន និងនិស្សិតដែលចង់បង្កើនសមត្ថភាពផ្នែកភាសាអង់គ្លេសពាណិជ្ជកម្ម (Business English)។

អ្នកនឹងទទួលបាន៖
- គំរូ និងវាក្យសព្ទសម្រាប់ការសរសេរអ៊ីមែលផ្លូវការ (Professional Emails)
- របៀបឆ្លើយតបទូរស័ព្ទ និងការដោះស្រាយបញ្ហាអតិថិជន
- តិចនិកធ្វើបទបង្ហាញ (Presentations) ឱ្យមានភាពទាក់ទាញ
- របៀបចរចាប្រាក់បៀវត្សរ៍ ឬតម្លៃសេវាកម្មជាភាសាអង់គ្លេស`,
    instructorId: 'inst-3',
    instructorName: 'អ្នកគ្រូ ម៉ារីយ៉ា ឡុង',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    category: 'ភាសាបរទេស (Language)',
    level: 'All Levels',
    price: 19.99,
    rating: 4.7,
    reviewsCount: 45,
    thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80',
    studentsCount: 380,
    isPublished: true,
    createdAt: '2026-03-01T09:00:00Z',
    modules: [
      {
        id: 'c3-m1',
        title: 'មេរៀនទី១៖ ការសរសេរអ៊ីមែលការងារប្រកបដោយវិជ្ជាជីវៈ',
        lessons: [
          {
            id: 'c3-m1-l1',
            title: '១.១ ទម្រង់ស្តង់ដារ និងរបៀបចាប់ផ្តើម និងបញ្ចប់អ៊ីមែលការងារ',
            duration: '09:30',
            content: 'រៀនពីរបៀបចាប់ផ្តើមជាមួយ Dear, Hi, របៀបបញ្ជាក់ពីគោលបំណងច្បាស់លាស់ និងការប្រើប្រាស់ពាក្យបិទបញ្ជាក់ការគោរព Best regards, Sincerely។'
          },
          {
            id: 'c3-m1-l2',
            title: '១.២ គំរូនៃការសរសេរអ៊ីមែលសុំច្បាប់ និងរាយការណ៍ការងារប្រចាំសប្តាហ៍',
            duration: '11:15',
            content: 'ចែករំលែកនូវ templates សំខាន់ៗសម្រាប់សរសេរផ្ញើទៅកាន់ប្រធានផ្នែក និងធនធានមនុស្ស (HR) ដោយមិនចាំបាច់ប្រើកម្មវិធីបកប្រែច្រើន។'
          }
        ]
      }
    ]
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    courseId: 'course-1',
    studentName: 'គឹម សៀង',
    rating: 5,
    comment: 'មេរៀនពន្យល់បានច្បាស់ៗល្អណាស់បាទ! ខ្ញុំធ្លាប់រៀនតាមយូធូបមិនងាយយល់ដូចរៀនវគ្គនេះទេ មានគម្រោងអនុវត្តផ្ទាល់ល្អណាស់។',
    date: '2026-05-20'
  },
  {
    id: 'rev-2',
    courseId: 'course-1',
    studentName: 'នារី រ័ត្ន',
    rating: 4,
    comment: 'ល្អណាស់សម្រាប់ការរៀនឡើងវិញនូវ React តែគួរតែបន្ថែមមេរៀនអំពី Docker ផងទើបកាន់តែអែម។ សរុបមកពិន្ទុពេញ!',
    date: '2026-05-24'
  },
  {
    id: 'rev-3',
    courseId: 'course-2',
    studentName: 'ចាន់ ដារ៉ា',
    rating: 5,
    comment: 'ខ្ញុំមិនធ្លាប់ដឹងពីរបៀបប្រើ Auto layout ទេពីមុនមក តែពេលនេះយល់ច្បាស់ចែស និងគូរ UI រហ័សជាងមុនឆ្ងាយណាស់។ អរគុណអ្នកគ្រូ!',
    date: '2026-05-18'
  }
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    courseId: 'course-1',
    senderId: 'std-default', // default logged in student
    senderName: 'សុខ ពិសិដ្ឋ (សិស្ស)',
    content: 'ជំរាបសួរលោកគ្រូ! ខ្ញុំមានចម្ងល់ត្រង់មេរៀនទី២.២ កម្មវិធី Counter App។ ហេតុអ្វីបានជាទិន្នន័យ State មិនផ្លាស់ប្តូរភ្លាមៗបន្ទាប់ពីខ្ញុំហៅ setState រួច?',
    timestamp: '2026-05-28T09:12:00Z'
  },
  {
    id: 'msg-2',
    courseId: 'course-1',
    senderId: 'inst-1',
    senderName: 'លោកគ្រូ សុខ ជា (គ្រូ)',
    content: 'សួស្តីពិសិដ្ឋ! សំណួរល្អណាស់។ ក្នុង React ការធ្វើបច្ចុប្បន្នភាព State គឺធ្វើឡើងជាលក្ខណៈ Asynchronous (មិនភ្លាមៗទេ)។ React ធ្វើការប្រមូលការផ្លាស់ប្តូរជាច្រើនរួចធ្វើការផ្សំផ្ដុំ (batching) វាបញ្ចូលគ្នាមុនពេល Render សារជាថ្មីដើម្បីរក្សាគុណភាពដំណើរការ (Performance)។ ប្រសិនបើយើងចង់ប្រើប្រាស់ State ថ្មីភ្លាមៗ យើងអាចប្រើ callback function ក្នុង setState ឬប្រើប្រាស់ useEffect ដើម្បីចាប់ការប្រែប្រួលរបស់ State នោះបាទ។',
    timestamp: '2026-05-28T09:30:00Z'
  },
  {
    id: 'msg-3',
    courseId: 'course-2',
    senderId: 'std-default',
    senderName: 'សុខ ពិសិដ្ឋ (សិស្ស)',
    content: 'ជំរាបសួរអ្នកគ្រូ! តើ Figma Desktop App អាចប្រើប្រឡងគូរបានដែរឬទេពេលដែលគ្មានអ៊ីនធឺណែត?',
    timestamp: '2026-05-27T14:15:00Z'
  },
  {
    id: 'msg-4',
    courseId: 'course-2',
    senderId: 'inst-2',
    senderName: 'អ្នកគ្រូ សុវណ្ណារី ម៉ៅ (គ្រូ)',
    content: 'សួស្តីពិសិដ្ឋចាស! Figma អាចដំណើរការ Offline បានខ្លះៗសម្រាប់ការកែសម្រួលឯកសារដែលបើករួចហើយ។ ប៉ុន្តែដើម្បីរក្សាទុកការផ្លាស់ប្តូរ និងសហការជាមួយអ្នកដទៃ (Collaboration) គឺទាមទារឱ្យមានអ៊ីនធឺណែតជាចាំបាច់ណា៎។',
    timestamp: '2026-05-27T15:00:00Z'
  }
];
