/*  
CHALLENGE - Categories Navigation  
- Create a `CategoriesNav` component in `/components`  
- Move the `<aside>` into it  
- Use it in the layout  
  
DOCS:
- https://react.dev/learn/your-first-component#defining-a-component
*/

import CategoriesNav from "@/components/CategoriesNav";

export default function ModelsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex flex-col min-h-screen md:flex-row">

     <CategoriesNav/>
      <main className="flex-1 p-4 md:ml-64">
        {children}
      </main>
    </div>
  );
}
