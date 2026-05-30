type DJCardProps = {
  id: string;
  name: string;
  image: string;
  description: string;
};

export default function DJCard({
  id,
  name,
  image,
  description,
}: DJCardProps) {
  const whatsappMessage = encodeURIComponent(
    `Hi Kalyan DJ Sounds & Events,

I am interested in:

${id}
${name}

Please share pricing and availability.

Thank you.`
  );

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300">

      <div className="bg-white">
  <img
    src={image}
    alt={name}
    className="
      w-full
      h-auto
      block
    "
  />
</div>

      <div className="p-6">

        <p className="text-xs tracking-[2px] uppercase text-[#D4AF37] font-medium mb-2">
          {id}
        </p>

        <h3 className="text-2xl font-serif text-gray-900 mb-3">
          {name}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          {description}
        </p>

        <a
          href={`https://wa.me/918125113113?text=${whatsappMessage}`}
          target="_blank"
          className="
            block
            w-full
            text-center
            bg-green-600
            text-white
            py-3
            rounded-xl
            font-medium
            hover:bg-green-700
            transition
          "
        >
          📲 Enquire On WhatsApp
        </a>

      </div>

    </div>
  );
}