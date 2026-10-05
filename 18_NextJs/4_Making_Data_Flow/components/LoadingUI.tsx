import Image from 'next/image'

export default function LoadingUI({
  children,
}: {
  children?: React.ReactNode
}) {
  return (
    <main>
      {children && (
        <h1 className="font-bold text-2xl text-orange-400 text-center mb-4">
          {children}
        </h1>
      )}
      <Image
        src="/img/spinner.svg"
        alt="Loading..."
        width={100}
        height={100}
        className="w-20 h-20 mx-auto"
        loading='eager'
      />
    </main>
  )
}
/*  
CHALLENGE - Create a loading screen for category pages  
  
- Add a new `loading.tsx` file for `/3d-models/categories/[categorySlug]`  
- Create and export a loading component  
- Design your own, or reuse the existing `LoadingUI` component  
- Test it by clicking into one of the category pages  
*/