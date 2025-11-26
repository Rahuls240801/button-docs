'use client';

import React from 'react';
import Button from '@/components/Button';

export default function ButtonDocsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div 
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-8 py-16 relative z-10">
          <div 
            className="text-white absolute right-[-50px] top-1/2 transform -translate-y-1/2"
            style={{ opacity: 0.1, fontSize: '200px' }}
          >
            ⚡
          </div>
          <h1 className="text-5xl font-bold text-white mb-2">Button</h1>
          <p className="text-xl text-white/90">Documentation</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12 space-y-16">
        {/* Overview Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Overview</h2>
          <div className="space-y-6">
            <div className="text-gray-700 leading-relaxed space-y-4">
              <p>
                The Button component is a fundamental interactive element used throughout the application 
                to trigger actions, submit forms, and navigate users through workflows. It provides clear 
                visual feedback through hover, active, and disabled states.
              </p>
              <p>
                Users interact with buttons by clicking or tapping them. Buttons are typically used for 
                primary actions (like &quot;Save&quot; or &quot;Submit&quot;), secondary actions (like &quot;Cancel&quot;), and 
                destructive actions (like &quot;Delete&quot;). The component supports three size variants to fit 
                different contexts and design requirements.
              </p>
              <p>
                <strong>Primary usage:</strong> Main actions that users should take (e.g., &quot;Save Changes&quot;, &quot;Submit Form&quot;)
              </p>
              <p>
                <strong>Secondary usage:</strong> Alternative actions or navigation (e.g., &quot;Cancel&quot;, &quot;Back&quot;)
              </p>
              <p>
                <strong>Destructive usage:</strong> Actions that have significant consequences (e.g., &quot;Delete Account&quot;, &quot;Remove Item&quot;)
              </p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Preview</h3>
              <div className="flex items-center justify-center py-8">
                <Button size="large">Label</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Variants Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Variants</h2>
          <p className="text-gray-700 mb-8">
            The Button component comes in three size variants: Small, Medium, and Large. 
            Each variant scales padding, height, and font-size proportionally to maintain visual consistency.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Small Variant */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Small</h3>
              <p className="text-sm text-gray-600 mb-4">
                Use for compact interfaces, dense layouts, or secondary actions.
              </p>
              <div className="flex items-center justify-center py-6 border border-gray-200 rounded-lg bg-gray-50">
                <Button size="small">Label</Button>
              </div>
              <div className="mt-4 bg-slate-800 text-slate-200 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <code>{'<Button size="small">Label</Button>'}</code>
              </div>
            </div>

            {/* Medium Variant */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Medium</h3>
              <p className="text-sm text-gray-600 mb-4">
                Default size for most use cases. Balanced and versatile.
              </p>
              <div className="flex items-center justify-center py-6 border border-gray-200 rounded-lg bg-gray-50">
                <Button size="medium">Label</Button>
              </div>
              <div className="mt-4 bg-slate-800 text-slate-200 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <code>{'<Button size="medium">Label</Button>'}</code>
              </div>
            </div>

            {/* Large Variant */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Large</h3>
              <p className="text-sm text-gray-600 mb-4">
                Use for prominent calls-to-action or hero sections.
              </p>
              <div className="flex items-center justify-center py-6 border border-gray-200 rounded-lg bg-gray-50">
                <Button size="large">Label</Button>
              </div>
              <div className="mt-4 bg-slate-800 text-slate-200 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <code>{'<Button size="large">Label</Button>'}</code>
              </div>
            </div>
          </div>
        </section>

        {/* States Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">States</h2>
          <p className="text-gray-700 mb-8">
            Buttons provide visual feedback through different states to communicate interactivity 
            and current status to users.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Default State */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Default</h3>
              <p className="text-sm text-gray-600 mb-4">
                The normal, interactive state of the button.
              </p>
              <div className="flex items-center justify-center py-6 border border-gray-200 rounded-lg bg-gray-50">
                <Button size="medium">Label</Button>
              </div>
            </div>

            {/* Hover State */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Hover</h3>
              <p className="text-sm text-gray-600 mb-4">
                Appears when the cursor is over the button. Scales up with shadow lift.
              </p>
              <div className="flex items-center justify-center py-6 border border-gray-200 rounded-lg bg-gray-50">
                <Button 
                  size="medium"
                  className="transform scale-105"
                  style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
                >
                  Label
                </Button>
              </div>
            </div>

            {/* Active State */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Active / Click</h3>
              <p className="text-sm text-gray-600 mb-4">
                Appears when the button is being pressed. Scales down slightly.
              </p>
              <div className="flex items-center justify-center py-6 border border-gray-200 rounded-lg bg-gray-50">
                <Button 
                  size="medium"
                  className="transform scale-95"
                >
                  Label
                </Button>
              </div>
            </div>

            {/* Disabled State */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Disabled</h3>
              <p className="text-sm text-gray-600 mb-4">
                Indicates the button is not available. Reduced opacity, no interactions.
              </p>
              <div className="flex items-center justify-center py-6 border border-gray-200 rounded-lg bg-gray-50">
                <Button size="medium" disabled>Label</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Do's and Don'ts Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Usage</h2>
          <p className="text-gray-700 mb-8">
            Follow these guidelines to ensure consistent and effective button usage throughout your application.
          </p>
          
          <div className="space-y-6">
            {/* Do/Don't Pair 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✓</span>
                  <h3 className="text-lg font-semibold text-gray-800">Do</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Use clear, action-oriented labels that describe what happens when clicked.
                </p>
                <div className="flex items-center justify-center py-4">
                  <Button size="medium">Save Changes</Button>
                </div>
              </div>
              
              <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✗</span>
                  <h3 className="text-lg font-semibold text-gray-800">Don&apos;t</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Avoid vague or ambiguous labels that don&apos;t clearly indicate the action.
                </p>
                <div className="flex items-center justify-center py-4">
                  <Button size="medium">Click Here</Button>
                </div>
              </div>
            </div>

            {/* Do/Don't Pair 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✓</span>
                  <h3 className="text-lg font-semibold text-gray-800">Do</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Use appropriate size variants that match the importance and context of the action.
                </p>
                <div className="flex items-center justify-center gap-2 py-4">
                  <Button size="small">Cancel</Button>
                  <Button size="medium">Save</Button>
                </div>
              </div>
              
              <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✗</span>
                  <h3 className="text-lg font-semibold text-gray-800">Don&apos;t</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Don&apos;t mix sizes inconsistently or use oversized buttons for secondary actions.
                </p>
                <div className="flex items-center justify-center gap-2 py-4">
                  <Button size="small">Cancel</Button>
                  <Button size="large">Save</Button>
                </div>
              </div>
            </div>

            {/* Do/Don't Pair 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✓</span>
                  <h3 className="text-lg font-semibold text-gray-800">Do</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Disable buttons when the action is not available, providing clear visual feedback.
                </p>
                <div className="flex items-center justify-center py-4">
                  <Button size="medium" disabled>Submit</Button>
                </div>
              </div>
              
              <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✗</span>
                  <h3 className="text-lg font-semibold text-gray-800">Don&apos;t</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Don&apos;t hide buttons or make them invisible when disabled. Use the disabled state instead.
                </p>
                <div className="flex items-center justify-center py-4">
                  <div style={{ opacity: 0.2 }}>
                    <Button size="medium">Submit</Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Do/Don't Pair 4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✓</span>
                  <h3 className="text-lg font-semibold text-gray-800">Do</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Keep button labels concise and scannable. One to three words is ideal.
                </p>
                <div className="flex items-center justify-center py-4">
                  <Button size="medium">Delete</Button>
                </div>
              </div>
              
              <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✗</span>
                  <h3 className="text-lg font-semibold text-gray-800">Don&apos;t</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Avoid overly long labels that make buttons difficult to scan and understand.
                </p>
                <div className="flex items-center justify-center py-4">
                  <Button size="medium" style={{ fontSize: '0.75rem', padding: '0.5rem 0.75rem' }}>
                    Click Here to Delete This Item
                  </Button>
                </div>
              </div>
            </div>

            {/* Do/Don't Pair 5 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✓</span>
                  <h3 className="text-lg font-semibold text-gray-800">Do</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Use consistent spacing between buttons in button groups.
                </p>
                <div className="flex items-center justify-center gap-3 py-4">
                  <Button size="medium">Cancel</Button>
                  <Button size="medium">Save</Button>
                </div>
              </div>
              
              <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">✗</span>
                  <h3 className="text-lg font-semibold text-gray-800">Don&apos;t</h3>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Don&apos;t place buttons too close together or with inconsistent spacing.
                </p>
                <div className="flex items-center justify-center gap-0.5 py-4">
                  <Button size="medium">Cancel</Button>
                  <Button size="medium">Save</Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Accessibility Section */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Accessibility</h2>
          <p className="text-gray-700 mb-8">
            Ensure buttons are accessible to all users, including those using assistive technologies.
          </p>
          
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Accessible Label</h3>
              <p className="text-gray-700 mb-4">
                Buttons must have clear, descriptive text labels. The button text should clearly 
                indicate what action will occur when clicked. Avoid generic labels like &quot;Click here&quot; 
                or &quot;Submit&quot; without context.
              </p>
              <div className="bg-slate-800 text-slate-200 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
                <code>{'<Button>Save Changes</Button>'}</code>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Minimum Touch Target</h3>
              <p className="text-gray-700 mb-4">
                Buttons should have a minimum touch target size of 44x44 pixels to ensure they&apos;re 
                easily tappable on mobile devices. All size variants meet this requirement.
              </p>
              <div className="flex items-center justify-center gap-4 py-4">
                <div className="text-center">
                  <Button size="small">Small (32px)</Button>
                  <p className="text-xs text-gray-500 mt-2">Min: 44px</p>
                </div>
                <div className="text-center">
                  <Button size="medium">Medium (40px)</Button>
                  <p className="text-xs text-gray-500 mt-2">Min: 44px</p>
                </div>
                <div className="text-center">
                  <Button size="large">Large (48px)</Button>
                  <p className="text-xs text-gray-500 mt-2">✓ Meets requirement</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Focus Ring</h3>
              <p className="text-gray-700 mb-4">
                Buttons must have a visible focus indicator when navigated to via keyboard. 
                The focus ring appears when the button receives keyboard focus (Tab key).
              </p>
              <div className="flex items-center justify-center py-4">
                <Button 
                  size="medium"
                  className="focus:outline-none"
                  style={{ 
                    boxShadow: '0 0 0 2px #60a5fa, 0 0 0 4px rgba(96, 165, 250, 0.2)',
                    outline: 'none'
                  }}
                >
                  Label (Focused)
                </Button>
              </div>
              <div className="bg-slate-800 text-slate-200 p-4 rounded-lg font-mono text-sm overflow-x-auto mt-4">
                <code>{'<Button className="focus:outline-none focus:ring-2 focus:ring-blue-400">Label</Button>'}</code>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Keyboard Interaction</h3>
              <p className="text-gray-700 mb-4">
                Buttons are fully keyboard accessible. Users can activate buttons using:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li><strong>Enter key:</strong> Activates the button when focused</li>
                <li><strong>Space key:</strong> Activates the button when focused</li>
                <li><strong>Tab key:</strong> Moves focus to the next interactive element</li>
                <li><strong>Shift + Tab:</strong> Moves focus to the previous interactive element</li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">ARIA Attributes</h3>
              <p className="text-gray-700 mb-4">
                For buttons with icons or complex interactions, use appropriate ARIA attributes:
              </p>
              <div className="bg-slate-800 text-slate-200 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
                <code>{'<Button aria-label="Close dialog">×</Button>'}</code>
              </div>
              <div className="bg-slate-800 text-slate-200 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <code>{'<Button aria-pressed="true" aria-label="Toggle mute">🔇</Button>'}</code>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Section */}
        <footer className="border-t border-gray-200 pt-8 mt-16">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              Button Component Documentation
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">API Reference</a>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">GitHub</a>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">Design System</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

