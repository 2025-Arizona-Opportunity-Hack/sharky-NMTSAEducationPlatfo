import { ColorSwatch } from './ColorSwatch';
import { Card } from './ui/card';

export function ColorShowcase() {
  const colorGroups = [
    {
      title: 'Base Colors',
      description: 'Primary background and foreground colors',
      colors: [
        { name: 'Background', variable: '--background', cssClass: 'bg-background' },
        { name: 'Foreground', variable: '--foreground', cssClass: 'bg-foreground' },
      ]
    },
    {
      title: 'Brand Colors',
      description: 'Primary and secondary brand colors',
      colors: [
        { name: 'Primary', variable: '--primary', cssClass: 'bg-primary' },
        { name: 'Primary Foreground', variable: '--primary-foreground', cssClass: 'bg-primary-foreground' },
        { name: 'Secondary', variable: '--secondary', cssClass: 'bg-secondary' },
        { name: 'Secondary Foreground', variable: '--secondary-foreground', cssClass: 'bg-secondary-foreground' },
      ]
    },
    {
      title: 'UI Elements',
      description: 'Card, popover, and surface colors',
      colors: [
        { name: 'Card', variable: '--card', cssClass: 'bg-card' },
        { name: 'Card Foreground', variable: '--card-foreground', cssClass: 'bg-card-foreground' },
        { name: 'Popover', variable: '--popover', cssClass: 'bg-popover' },
        { name: 'Popover Foreground', variable: '--popover-foreground', cssClass: 'bg-popover-foreground' },
      ]
    },
    {
      title: 'Interactive States',
      description: 'Muted, accent, and interactive element colors',
      colors: [
        { name: 'Muted', variable: '--muted', cssClass: 'bg-muted' },
        { name: 'Muted Foreground', variable: '--muted-foreground', cssClass: 'bg-muted-foreground' },
        { name: 'Accent', variable: '--accent', cssClass: 'bg-accent' },
        { name: 'Accent Foreground', variable: '--accent-foreground', cssClass: 'bg-accent-foreground' },
      ]
    },
    {
      title: 'Feedback Colors',
      description: 'Destructive and error state colors',
      colors: [
        { name: 'Destructive', variable: '--destructive', cssClass: 'bg-destructive' },
        { name: 'Destructive Foreground', variable: '--destructive-foreground', cssClass: 'bg-destructive-foreground' },
      ]
    },
    {
      title: 'Form Elements',
      description: 'Input, border, and ring colors',
      colors: [
        { name: 'Border', variable: '--border', cssClass: 'bg-border' },
        { name: 'Input', variable: '--input', cssClass: 'bg-input' },
        { name: 'Input Background', variable: '--input-background', cssClass: 'bg-input-background' },
        { name: 'Ring', variable: '--ring', cssClass: 'bg-ring' },
        { name: 'Switch Background', variable: '--switch-background', cssClass: 'bg-switch-background' },
      ]
    },
    {
      title: 'Chart Colors',
      description: 'Data visualization color palette',
      colors: [
        { name: 'Chart 1', variable: '--chart-1', cssClass: 'bg-chart-1' },
        { name: 'Chart 2', variable: '--chart-2', cssClass: 'bg-chart-2' },
        { name: 'Chart 3', variable: '--chart-3', cssClass: 'bg-chart-3' },
        { name: 'Chart 4', variable: '--chart-4', cssClass: 'bg-chart-4' },
        { name: 'Chart 5', variable: '--chart-5', cssClass: 'bg-chart-5' },
      ]
    },
    {
      title: 'Sidebar Colors',
      description: 'Sidebar-specific color tokens',
      colors: [
        { name: 'Sidebar', variable: '--sidebar', cssClass: 'bg-sidebar' },
        { name: 'Sidebar Foreground', variable: '--sidebar-foreground', cssClass: 'bg-sidebar-foreground' },
        { name: 'Sidebar Primary', variable: '--sidebar-primary', cssClass: 'bg-sidebar-primary' },
        { name: 'Sidebar Primary Foreground', variable: '--sidebar-primary-foreground', cssClass: 'bg-sidebar-primary-foreground' },
        { name: 'Sidebar Accent', variable: '--sidebar-accent', cssClass: 'bg-sidebar-accent' },
        { name: 'Sidebar Accent Foreground', variable: '--sidebar-accent-foreground', cssClass: 'bg-sidebar-accent-foreground' },
        { name: 'Sidebar Border', variable: '--sidebar-border', cssClass: 'bg-sidebar-border' },
        { name: 'Sidebar Ring', variable: '--sidebar-ring', cssClass: 'bg-sidebar-ring' },
      ]
    },
  ];

  return (
    <div className="space-y-12">
      {colorGroups.map((group, index) => (
        <section key={index} className="space-y-6">
          <div>
            <h2>{group.title}</h2>
            <p className="text-muted-foreground">{group.description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {group.colors.map((color, colorIndex) => (
              <ColorSwatch
                key={colorIndex}
                name={color.name}
                variable={color.variable}
                cssClass={color.cssClass}
              />
            ))}
          </div>
        </section>
      ))}

      {/* Color Usage Examples */}
      <section className="space-y-6 mt-16">
        <div>
          <h2>Usage Examples</h2>
          <p className="text-muted-foreground">See how colors work together in common UI patterns</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card Example */}
          <Card className="p-6 space-y-4">
            <h3>Card Component</h3>
            <p className="text-muted-foreground">
              This is an example of a card using the card background and foreground colors.
            </p>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg">
                Primary Button
              </button>
              <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg">
                Secondary Button
              </button>
            </div>
          </Card>

          {/* Muted Example */}
          <Card className="p-6 space-y-4 bg-muted">
            <h3>Muted Background</h3>
            <p className="text-muted-foreground">
              This card uses the muted background color for a subtle appearance.
            </p>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-accent text-accent-foreground rounded-lg">
                Accent Button
              </button>
              <button className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg">
                Destructive
              </button>
            </div>
          </Card>
        </div>

        {/* Chart Colors Demo */}
        <Card className="p-6 space-y-4">
          <h3>Chart Color Palette</h3>
          <p className="text-muted-foreground">
            Five distinct colors for data visualization
          </p>
          <div className="flex gap-2 h-20">
            <div className="flex-1 bg-chart-1 rounded-lg"></div>
            <div className="flex-1 bg-chart-2 rounded-lg"></div>
            <div className="flex-1 bg-chart-3 rounded-lg"></div>
            <div className="flex-1 bg-chart-4 rounded-lg"></div>
            <div className="flex-1 bg-chart-5 rounded-lg"></div>
          </div>
        </Card>
      </section>
    </div>
  );
}
