import LoadingUI from '@/components/LoadingUI'

export default function ModelsLoading() {  
  return (  
   <LoadingUI>Loading models...</LoadingUI>
  )  
}

/*
CHALLENGE - Create LoadingUI Component
- Create new `LoadingUI.tsx` component using existing `main` element
- Use `{children}` to customise and dynamically render `h1` text
- Replace existing content in `loading.tsx` with this new Component
*/