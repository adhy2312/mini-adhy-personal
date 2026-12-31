const { createClient } = require('@sanity/client');

const token = process.env.SANITY_WRITE_TOKEN;
if (!token || !token.trim()) {
  throw new Error('SANITY_WRITE_TOKEN environment variable is required.');
}

const client = createClient({
  projectId: 'uefti8ya',
  dataset: 'production',
  token: token,
  useCdn: false,
  apiVersion: '2023-01-01',
});

async function seedData() {
  const experiences = [
    {
      _type: 'experience',
      organization: 'ISTE SC MBCET',
      order: 1,
      roles: [
        {
          _key: 'r1',
          title: 'PR and Media Head',
          startDate: 'Sep 2025',
          endDate: 'Present',
          description: ''
        },
        {
          _key: 'r2',
          title: 'PR and Media Junior Execom Member',
          startDate: 'Mar 2025',
          endDate: 'Sep 2025',
          description: ''
        }
      ]
    },
    {
      _type: 'experience',
      organization: 'FRAMES MBCET',
      order: 2,
      roles: [
        {
          _key: 'r3',
          title: 'Creative Curator',
          startDate: 'Aug 2025',
          endDate: 'Present',
          description: ''
        },
        {
          _key: 'r4',
          title: 'Active Member',
          startDate: 'Jan 2025',
          endDate: 'Aug 2025',
          description: ''
        }
      ]
    }
  ];

  for (const exp of experiences) {
    try {
      const res = await client.create(exp);
      console.log(`Created experience for ${exp.organization}: ${res._id}`);
    } catch (err) {
      console.error(`Failed to create experience for ${exp.organization}:`, err);
    }
  }
}

seedData();
