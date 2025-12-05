'use client'

import Button from '@/component/ui/base/Button'

const PageChildren = () => {


  return (
    <div className="p-10 bg-white dark:bg-gray-800">
            <Button
              type="submit"
              disabled={ false }
              isLoading={ false }
              onClick={ ()=>{} }
              className="bg-theme-primary hover:bg-theme-primary/80 w-full rounded-md border-none px-4 py-3 text-white transition-colors"
            >
                Button
            </Button>
    </div>
  )
}

export default PageChildren
