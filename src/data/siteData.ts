import { loadImages, loadVideos } from '@/utils/loadAssets'

// Load images and videos dynamically from folders
const allImages = loadImages()
const allVideos = loadVideos()

// Generate projects dynamically from available images
const generateProjects = () => {
  const categories = ['modern', 'german', 'large']
  const projects = []
  
  // Distribute images across projects (3 images per project)
  const imagesPerProject = 3
  const numberOfProjects = Math.min(Math.floor(allImages.length / imagesPerProject), categories.length)
  
  for (let i = 0; i < numberOfProjects; i++) {
    const startIndex = i * imagesPerProject
    const projectImages = allImages.slice(startIndex, startIndex + imagesPerProject)
    
    if (projectImages.length > 0) {
      projects.push({
        id: i + 1,
        title: `مشروع مطبخ ${i + 1}`,
        description: categories[i] === 'modern' 
          ? 'تصميم عصري لمطبخ فاخر مع حلول تخزين ذكية'
          : categories[i] === 'german'
          ? 'مطبخ ألماني بتصميم كلاسيكي فاخر'
          : 'تصميم متكامل لمطبخ بمساحة واسعة',
        category: categories[i],
        images: projectImages,
      })
    }
  }
  
  return projects
}

export const siteData = {
  company: {
    name: 'البراء للمطابخ الألمانية',
    nameEn: 'Al-Bara German Kitchens',
    phone: '0557039281',
    phoneFull: '+966557039281',
    mapsUrl: 'https://maps.app.goo.gl/bsfJ1tEXbH5HkpzYA',
    whatsappUrl: 'https://wa.me/966557039281',
    reviewsUrl: 'https://www.google.com/maps/place/%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D8%A1+%D9%84%D9%84%D9%85%D8%B7%D8%A7%D8%A8%D8%AE+%D8%A7%D9%84%D8%A7%D9%84%D9%85%D8%A7%D9%86%D9%8A%D9%87%E2%80%AD/@21.4726753,39.9395317,2233m/data=!3m1!1e3!4m8!3m7!1s0x15c201c8c843e263:0xfef1cc18f0576630!8m2!3d21.4706947!4d39.9313181!9m1!1b1!16s%2Fg%2F11gglt4gzh?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D',
  },
  hero: {
    title: 'البراء للمطابخ الألمانية',
    subtitle: 'تصاميم مطابخ ألمانية تجمع بين الأناقة، الجودة والدقة',
    cta: [
      { text: 'استعرض أعمالنا', link: '#projects' },
      { text: 'اطلب تصميم مطبخك', link: '#contact' },
      { text: 'تواصل معنا', link: '#contact' },
      { text: 'موقعنا على الخريطة', link: '#location' },
    ],
  },
  about: {
    title: 'من نحن',
    description: 'البراء للمطابخ الألمانية أفضل مكان في جودة الرخام، بخبرة في المجال 20 سنة وضمان 10 سنوات على الشغل. نقدم تصاميم عصرية تجمع بين الأناقة والعملية مع الاهتمام بأدق التفاصيل.',
    vision: 'نسعى لتقديم أفضل حلول المطابخ التي تلبي تطلعات عملائنا وتجسد الذوق الرفيع والجودة الألمانية.',
    values: [
      { title: 'أفضل مكان في جودة الرخام', description: 'نستخدم أفضل أنواع الرخام والخامات في تنفيذ مطابخنا' },
      { title: 'خبرة 20 سنة', description: 'خبرة واسعة في المجال تمتد لأكثر من 20 عاماً' },
      { title: 'ضمان 10 سنوات', description: 'ضمان شامل على الشغل لمدة 10 سنوات كاملة' },
      { title: 'الاحترافية', description: 'فريق متخصص ذو خبرة في تصميم المطابخ' },
    ],
  },
  services: [
    {
      id: 1,
      title: 'تصميم المطابخ',
      description: 'تصاميم مخصصة تناسب احتياجاتك وتفضيلاتك',
      icon: 'design',
    },
    {
      id: 2,
      title: 'تنفيذ المطابخ',
      description: 'تنفيذ احترافي بدقة عالية وجودة متميزة',
      icon: 'build',
    },
    {
      id: 3,
      title: 'المطابخ الألمانية',
      description: 'تصاميم ألمانية أصيلة تجمع بين الأناقة والجودة',
      icon: 'german',
    },
    {
      id: 4,
      title: 'التصميم الداخلي',
      description: 'حلول متكاملة لتصميم داخلي للمطبخ',
      icon: 'interior',
    },
    {
      id: 5,
      title: 'اختيار الخامات',
      description: 'مساعدة في اختيار أفضل الخامات والألوان',
      icon: 'materials',
    },
    {
      id: 6,
      title: 'حلول التخزين',
      description: 'تصاميم ذكية لاستغلال المساحة بشكل مثالي',
      icon: 'storage',
    },
    {
      id: 7,
      title: 'التشطيبات',
      description: 'تشطيبات فاخرة تضفي لمسة من الفخامة',
      icon: 'finish',
    },
    {
      id: 8,
      title: 'التركيب',
      description: 'تركيب احترافي مع ضمان الجودة',
      icon: 'install',
    },
  ],
  whyChooseUs: [
    {
      id: 1,
      title: 'تصميم عصري',
      description: 'تصاميم حديثة تواكب أحدث الاتجاهات العالمية',
    },
    {
      id: 2,
      title: 'دقة في التفاصيل',
      description: 'نهتم بأدق التفاصيل لضمان أفضل النتائج',
    },
    {
      id: 3,
      title: 'جودة الخامات',
      description: 'نستخدم أفضل الخامات والمواد المتاحة',
    },
    {
      id: 4,
      title: 'حلول عملية',
      description: 'نقدم حلول عملية تناسب الاستخدام اليومي',
    },
    {
      id: 5,
      title: 'اهتمام بالتفاصيل',
      description: 'نولي اهتماماً خاصاً لكل تفصيل في المشروع',
    },
    {
      id: 6,
      title: 'تجربة متكاملة',
      description: 'تجربة تصميم متكاملة من البداية للنهاية',
    },
  ],
  reviews: [
    {
      name: 'أحمد محمد',
      location: 'الرياض',
      rating: 5,
      text: 'تجربة رائعة مع البراء للمطابخ الألمانية. التصميم كان ممتازاً والتنفيذ احترافي. أنصح الجميع بالتعامل معهم.',
    },
    {
      name: 'سارة العتيبي',
      location: 'جدة',
      rating: 5,
      text: 'مطبخي الجديد أصبح حلمي حقيقة. الجودة عالية والخدمة ممتازة. شكراً لفريق البراء.',
    },
    {
      name: 'خالد الشمري',
      location: 'الدمام',
      rating: 5,
      text: 'أفضل مطبخ ألماني رأيته. التفاصيل دقيقة والتصميم عصري. سعيد جداً بالنتيجة.',
    },
    {
      name: 'نورة القحطاني',
      location: 'مكة المكرمة',
      rating: 5,
      text: 'خدمة عملاء ممتازة ومتابعة دقيقة. المطبخ أصبح أجمل ما في المنزل.',
    },
    {
      name: 'فهد الدوسري',
      location: 'الخبر',
      rating: 5,
      text: 'جودة عالية وأسعار مناسبة. الفريق محترف ومتعاون. أنصح بشدة.',
    },
    {
      name: 'منى السالم',
      location: 'الطائف',
      rating: 5,
      text: 'تجربة استثنائية من البداية للنهاية. المطبخ فاق توقعاتي.',
    },
  ],
  images: allImages,
  videos: allVideos,
  projects: generateProjects(),
  navLinks: [
    { title: 'الرئيسية', link: '#hero' },
    { title: 'من نحن', link: '#about' },
    { title: 'الخدمات', link: '#services' },
    { title: 'أعمالنا', link: '#projects' },
    { title: 'الفيديوهات', link: '#videos' },
    { title: 'المعرض', link: '#gallery' },
    { title: 'آراء العملاء', link: '#reviews' },
    { title: 'الموقع', link: '#location' },
    { title: 'تواصل معنا', link: '#contact' },
  ],
}
