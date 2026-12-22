import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import { getMedia } from '../../data/media'

const EQUIPMENT_HIGHLIGHTS = [
  {
    name: 'Pro Free Weights & Dumbbells',
    zone: 'Hypertrophy Floor',
    imageKey: 'bodybuilding',
    spec: '2.5 kg – 60 kg pairs · Dual cable stacks',
    accent: 'lime',
  },
  {
    name: 'Calibrated Barbells & Power Racks',
    zone: 'Strength Zone',
    imageKey: 'strength',
    spec: '18 competition racks · Olympic plates',
    accent: 'lime',
  },
  {
    name: 'Heavy Bags, Ring & Boxing Gear',
    zone: 'Combat Arena',
    imageKey: 'boxing',
    spec: '24 leather bags · 20ft elevated ring',
    accent: 'crimson',
  },
  {
    name: 'Curved Treadmills & Assault Bikes',
    zone: 'Cardio & Turf',
    imageKey: 'cardio',
    spec: '32 sprint stations · Battle ropes & sleds',
    accent: 'lime',
  },
]

export default function EquipmentShowcaseSection() {
  return (
    <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeading
          eyebrow="Club Hardware & Design Language"
          title="Matte Black"
          accentWord="Pro Equipment"
          description="Every zone pairs matte-black steel, brushed hardware, knurled grips, and electric lime/crimson accents engineered for serious daily output."
        />
        <Link to="/about" className="shrink-0">
          <Button variant="outline" icon={ArrowRight} iconPosition="right">
            Explore Facilities
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EQUIPMENT_HIGHLIGHTS.map((item) => {
          const isCrimson = item.accent === 'crimson'
          return (
            <div
              key={item.name}
              className="group relative rounded-3xl overflow-hidden border border-white/10 aspect-[16/10]"
            >
              <img
                src={getMedia(item.imageKey)}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/35 to-transparent" />
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md ${
                    isCrimson
                      ? 'bg-black/75 text-[#F44336] border-[#F44336]/40'
                      : 'bg-black/75 text-[#C6FF00] border-[#C6FF00]/35'
                  }`}
                >
                  {item.zone}
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1 flex items-center gap-1.5">
                    <CheckCircle2 className={`w-3.5 h-3.5 ${isCrimson ? 'text-[#F44336]' : 'text-[#C6FF00]'}`} />
                    {item.spec}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
