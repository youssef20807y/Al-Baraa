import { siteData } from '@/data/siteData'
import Button from './Button'

const CTA = () => {
  return (
    <section className="section-padding bg-gold-600">
      <div className="container-custom text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          جاهز لتصميم مطبخك؟
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          تواصل مع البراء للمطابخ الألمانية وابدأ تصميم مطبخك اليوم
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="primary"
            size="lg"
            onClick={() => {
              const element = document.querySelector('#contact')
              if (element) {
                element.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                })
              }
            }}
          >
            تواصل معنا
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => window.open(siteData.company.whatsappUrl, '_blank', 'noopener,noreferrer')}
          >
            اطلب تصميمك
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CTA
