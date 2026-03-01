import Image from 'next/image'

export default function MyImage() {
  return (
    <Image
      src="https://res.cloudinary.com/your-cloud-name/image/upload/your-image.jpg"
      alt="Description of the image"
      width={500}
      height={300}
    />
  )
}
