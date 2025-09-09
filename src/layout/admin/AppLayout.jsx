import React, { useState } from 'react'
import AppSidebar from './AppSidebar'
import AppHeader from './AppHeader'

const AppLayout = ({ children }) => {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  return (
    <React.Fragment>
        <div className={`flex h-screen bg-gray-50 dark:bg-gray-900 ${
          isSideMenuOpen ? 'overflow-hidden' : ''
        }`}>
            {/* Sidebar */}
                <AppSidebar
                    isSideMenuOpen={isSideMenuOpen}
                    setIsSideMenuOpen={setIsSideMenuOpen}
                />
            {/* End Sidebar */}
            <div className="flex flex-col flex-1 w-full">
                {/* Header */}
                    <AppHeader />
                {/* End Header */}

                {/* Page content */}
                    <main className="h-full overflow-y-auto">
                        <div className="container px-6 mx-auto grid">
                            {children}
                        </div>
                    </main>
                {/* End Page content */}
            </div>
        </div>
    </React.Fragment>
  )
}

export default AppLayout