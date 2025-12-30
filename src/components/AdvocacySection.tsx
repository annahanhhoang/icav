import { FileText, Users, Megaphone } from 'lucide-react';

const campaigns = [
  {
    icon: FileText,
    title: "ICAV Charter of Adoptee Rights",
    description: "A comprehensive document outlining the fundamental rights that should be afforded to all intercountry adoptees.",
    status: "Active",
    statusColor: "bg-green-100 text-green-800"
  },
  {
    icon: Users,
    title: "UN Submissions",
    description: "Formal submissions to United Nations bodies on intercountry adoption practices and adoptee rights.",
    status: "Ongoing",
    statusColor: "bg-blue-100 text-blue-800"
  },
  {
    icon: Megaphone,
    title: "Government Policy Advocacy",
    description: "Working with governments worldwide to improve adoption policies and support services for adoptees.",
    status: "In Progress",
    statusColor: "bg-orange-100 text-orange-800"
  }
];

export function AdvocacySection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-6">Advocacy & Policy</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            ICAV actively advocates for adoptee rights through policy work, 
            submissions to international bodies, and campaigns for systemic change.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {campaigns.map((campaign, index) => (
            <div key={index} className="rounded-lg border bg-card text-card-foreground shadow-sm text-center hover:shadow-lg transition-shadow">
              <div className="flex flex-col space-y-1.5 p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <campaign.icon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl leading-none tracking-tight">{campaign.title}</h3>
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${campaign.statusColor}`}>
                  {campaign.status}
                </span>
              </div>
              <div className="p-6 pt-0">
                <p className="text-sm text-muted-foreground">{campaign.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-8">
          <h3 className="text-2xl mb-4">Want to support adoptee rights?</h3>
          <p className="mb-6 text-lg opacity-90">
            Learn how you can help advocate for change and support the intercountry adoptee community.
          </p>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-11 px-8 bg-white text-purple-600 hover:bg-gray-100">
            Learn How You Can Help
          </button>
        </div>
      </div>
    </section>
  );
}