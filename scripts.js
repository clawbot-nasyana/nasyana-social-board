const BOARD_DATA = {
  client: {
    slug: 'nasyana',
    name: 'Nasyana',
    colors: {
      primary: '#E53935',
      secondary: '#43A047',
      accent: '#1E88E5'
    }
  },
  varieties: [
    {
      id: 'variety-a',
      name: 'Bold & Energetic',
      styleType: 'bold',
      description: 'A high-impact, attention-grabbing design with strong contrast and dynamic movement inspired by adventurous travel.',
      posts: [
        {
          id: 'a1',
          title: 'Flash Sale — 50% Off Getaways!',
          concept: 'A bold promo post featuring a jet plane seemingly breaking through the post frame, surrounded by bursting discount tags.',
          visual: 'Foreground: angled plane crossing center, background: large red shapes with blue accent streaks, discount tag overlay. Big, aggressive headline overlaid on the wing.',
          copy: 'Don’t miss our limited-time offer — 50% off flights to amazing destinations!',
          cta: 'Book Now',
          ratio: '1:1'
        },
        {
          id: 'a2',
          title: 'Your Summer Adventure Awaits',
          concept: 'A kinetic visual with waves, palm trees, and a dynamic path leading to a beach horizon, radiating summer energy.',
          visual: 'Big sun, blue lines for waves, red and green travel icons, energetic swirl path from corner to center.',
          copy: 'Escape to sun, sand, and savings with Nasyana!',
          cta: 'Explore Destinations',
          ratio: '4:5'
        },
        {
          id: 'a3',
          title: 'Quick Booking, Zero Hassle',
          concept: 'Motion blur effect on a flight ticket graphic, dramatizing speed and simplicity.',
          visual: 'Ticket zooming across red background, blue highlight trail, bold headline following curve of ticket.',
          copy: 'Book in seconds. Your adventure is just a click away.',
          cta: 'Try Now',
          ratio: '1:1'
        }
      ]
    },
    {
      id: 'variety-b',
      name: 'Classic / Professional',
      styleType: 'professional',
      description: 'A timeless, balanced approach inspired by traditional travel agencies — refined, trustworthy, and clear.',
      posts: [
        {
          id: 'b1',
          title: 'Featured Destination: Kyoto',
          concept: 'A calming photo of Kyoto’s temples with a minimalist overlay for info and CTA.',
          visual: 'Full-bleed photo, top/bottom bars for heading and CTA, soft blue accent underlining location name.',
          copy: 'Experience the beauty and culture of Kyoto. Flights available now.',
          cta: 'View Details',
          ratio: '4:5'
        },
        {
          id: 'b2',
          title: 'Insider Travel Tips',
          concept: 'Simple, friendly infographic with icons for packing tips, best times, and easy prep.',
          visual: 'Main area split with icons and tip bulleted text, subtle green accent divider.',
          copy: 'Travel smarter: Top tips for smooth journeys to any destination!',
          cta: 'Read Tips',
          ratio: '1:1'
        },
        {
          id: 'b3',
          title: 'Plan Your Spring Getaway',
          concept: 'Elegant, well-balanced layout showing cherry blossoms and a quiet scenic view.',
          visual: 'Side-by-side: image left, info right, lots of white space, soft red headline, clean CTA button.',
          copy: 'Unwind this spring — exclusive deals to beautiful destinations await.',
          cta: 'See Offers',
          ratio: '4:5'
        }
      ]
    },
    {
      id: 'variety-c',
      name: 'Playful / Social',
      styleType: 'playful',
      description: 'Friendly, community-driven concepts with rounded shapes, sticker energy, and social-first hooks.',
      posts: [
        {
          id: 'c1',
          title: '#TravelBuddies Roll Call!',
          concept: 'Invite to tag friends, with animated character stickers holding tickets.',
          visual: 'Doodle-like characters at bottom, chat bubble overlays, green and blue sticker splashes, prominent hashtag.',
          copy: 'Tag your travel buddy below — adventures are better together!',
          cta: 'Tag & Share',
          ratio: '1:1'
        },
        {
          id: 'c2',
          title: 'Win Free Tickets!',
          concept: 'Contest post with energetic confetti, airplane, and playful CTA badge.',
          visual: 'Blue and red party accents, big playful ticket icon, CTA badge pulsing.',
          copy: 'Enter now for a chance to win free flight tickets with Nasyana!',
          cta: 'Join Contest',
          ratio: '1:1'
        }
      ]
    }
  ]
};

const filtersEl = document.getElementById('filters');
const postGridEl = document.getElementById('postGrid');
const boardStatsEl = document.getElementById('boardStats');
const cardTemplate = document.getElementById('postCardTemplate');

let activeVariety = 'all';

function flattenPosts() {
  return BOARD_DATA.varieties.flatMap((variety) =>
    variety.posts.map((post) => ({ ...post, varietyId: variety.id, varietyName: variety.name, styleType: variety.styleType }))
  );
}

function getVisiblePosts() {
  const posts = flattenPosts();
  return activeVariety === 'all' ? posts : posts.filter((post) => post.varietyId === activeVariety);
}

function renderFilters() {
  const items = [
    { id: 'all', name: 'All varieties' },
    ...BOARD_DATA.varieties.map(({ id, name }) => ({ id, name }))
  ];

  filtersEl.innerHTML = '';

  items.forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `filter-btn${item.id === activeVariety ? ' is-active' : ''}`;
    button.textContent = item.name;
    button.addEventListener('click', () => {
      activeVariety = item.id;
      renderFilters();
      renderPosts();
    });
    filtersEl.appendChild(button);
  });
}

function buildMockup(post, styleType) {
  const mockup = document.createElement('div');
  mockup.className = 'mockup__inner';

  const chip = document.createElement('div');
  chip.className = 'mockup__chip';
  chip.textContent = post.cta;

  const headline = document.createElement('h3');
  headline.className = 'mockup__headline';
  headline.textContent = post.title;

  const visual = document.createElement('div');
  visual.className = 'mockup__visual';
  if (styleType === 'playful') {
    visual.style.transform = 'rotate(-8deg)';
  } else if (styleType === 'professional') {
    visual.style.borderRadius = '22px';
  }

  mockup.append(chip, headline, visual);
  return mockup;
}

function copyPostText(post, button) {
  const text = `${post.title}\n\nConcept: ${post.concept}\nVisual: ${post.visual}\nCopy: ${post.copy}\nCTA: ${post.cta}\nRatio: ${post.ratio}`;

  navigator.clipboard.writeText(text).then(() => {
    const original = button.textContent;
    button.textContent = 'Copied';
    button.classList.add('is-copied');
    setTimeout(() => {
      button.textContent = original;
      button.classList.remove('is-copied');
    }, 1400);
  }).catch(() => {
    button.textContent = 'Copy failed';
    setTimeout(() => {
      button.textContent = 'Copy text';
    }, 1400);
  });
}

function renderPosts() {
  const posts = getVisiblePosts();
  postGridEl.innerHTML = '';
  boardStatsEl.textContent = `${posts.length} post concept${posts.length === 1 ? '' : 's'} shown`;

  if (!posts.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'No concepts match that filter.';
    postGridEl.appendChild(empty);
    return;
  }

  posts.forEach((post) => {
    const fragment = cardTemplate.content.cloneNode(true);
    const card = fragment.querySelector('.post-card');
    const mockupShell = fragment.querySelector('.mockup');
    const ratioBadge = fragment.querySelector('.ratio-badge');
    const varietyEl = fragment.querySelector('.post-variety');
    const titleEl = fragment.querySelector('.post-title');
    const conceptEl = fragment.querySelector('.post-concept');
    const visualEl = fragment.querySelector('.post-visual');
    const copyEl = fragment.querySelector('.post-copy');
    const ctaEl = fragment.querySelector('.cta-pill');
    const idEl = fragment.querySelector('.post-id');
    const copyBtn = fragment.querySelector('.copy-btn');

    card.dataset.variety = post.varietyId;
    ratioBadge.textContent = post.ratio;
    varietyEl.textContent = post.varietyName;
    titleEl.textContent = post.title;
    conceptEl.textContent = post.concept;
    visualEl.textContent = post.visual;
    copyEl.textContent = post.copy;
    ctaEl.textContent = post.cta;
    idEl.textContent = post.id.toUpperCase();

    if (post.styleType === 'professional' || post.styleType === 'playful') {
      mockupShell.dataset.style = post.styleType;
    }

    if (post.ratio === '4:5') {
      mockupShell.style.aspectRatio = '4 / 5';
    } else {
      mockupShell.style.aspectRatio = '1 / 1';
    }

    mockupShell.appendChild(buildMockup(post, post.styleType));
    copyBtn.addEventListener('click', () => copyPostText(post, copyBtn));

    postGridEl.appendChild(fragment);
  });
}

renderFilters();
renderPosts();
