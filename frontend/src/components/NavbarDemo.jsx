// Demo component to showcase the new Navbar
export default function NavbarDemo() {
  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="gradient-text text-responsive-3xl font-bold font-poppins mb-4">
            Production Navbar Demo
          </h1>
          <p className="text-responsive-lg text-secondary max-w-2xl mx-auto">
            A modern, responsive navbar with glassmorphism effects, smooth animations, 
            and premium design inspired by Vercel and Linear.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="card p-6 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4 font-poppins">Desktop Features</h3>
            <ul className="space-y-2 text-secondary">
              <li>• Logo with gradient text and hover scale effect</li>
              <li>• Center navigation with smooth underline animation</li>
              <li>• Dark mode toggle with rotation animation</li>
              <li>• User dropdown with glassmorphism effect</li>
              <li>• Smooth shadow on scroll</li>
              <li>• Active route highlighting</li>
            </ul>
          </div>

          <div className="card p-6 animate-fade-in" style={{animationDelay: '0.2s'}}>
            <h3 className="text-xl font-semibold mb-4 font-poppins">Mobile Features</h3>
            <ul className="space-y-2 text-secondary">
              <li>• Hamburger menu with smooth animation</li>
              <li>• Full-screen slide-in sidebar</li>
              <li>• Backdrop blur overlay</li>
              <li>• Stacked navigation links with icons</li>
              <li>• User profile section in sidebar</li>
              <li>• Responsive at 768px breakpoint</li>
            </ul>
          </div>
        </div>

        <div className="glass rounded-xl p-8 mb-12">
          <h3 className="text-xl font-semibold mb-4 font-poppins">Technical Implementation</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <h4 className="font-medium text-primary mb-2">Animations</h4>
              <p className="text-secondary">Smooth transitions, scale effects, rotation animations, and slide animations</p>
            </div>
            <div>
              <h4 className="font-medium text-primary mb-2">Design System</h4>
              <p className="text-secondary">Uses custom CSS variables, glassmorphism utilities, and theme-aware colors</p>
            </div>
            <div>
              <h4 className="font-medium text-primary mb-2">Accessibility</h4>
              <p className="text-secondary">Keyboard navigation, focus states, and screen reader friendly</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-xl font-semibold mb-4 font-poppins">Try the Features</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="px-4 py-2 bg-surface border border-color rounded-lg text-sm">
              🌙 Toggle dark mode in the navbar
            </div>
            <div className="px-4 py-2 bg-surface border border-color rounded-lg text-sm">
              📱 Try the mobile menu
            </div>
            <div className="px-4 py-2 bg-surface border border-color rounded-lg text-sm">
              📜 Scroll to see navbar shadow
            </div>
          </div>
        </div>

        {/* Add some content to enable scrolling */}
        <div className="mt-24 space-y-8">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="card p-6">
              <h4 className="text-lg font-medium mb-2">Demo Content {i + 1}</h4>
              <p className="text-secondary">
                This is demo content to enable scrolling and test the navbar's scroll effects. 
                The navbar will show a smooth shadow animation when you scroll down.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}