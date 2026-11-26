// ✏️ Photos and videos of the Gallery. Files live in /public/gallery/ (<id>.jpg + <id>-t.jpg thumbnail).
export type GalleryCat = 'Stage & events' | 'Clubs & volunteering' | 'Friends & life' | 'Family' | 'Behind the screen'

export type MediaItem = {
  id: string
  kind: 'image' | 'video'
  src: string
  thumb: string
  cat: GalleryCat
  title: string
  caption: string
  /** CSS object-position of the thumbnail, keeps faces in frame */
  pos: string
}

export const galleryCats: GalleryCat[] = ['Stage & events', 'Clubs & volunteering', 'Friends & life', 'Family', 'Behind the screen']

const base = import.meta.env.BASE_URL
const img = (id: string, cat: GalleryCat, title: string, caption: string, pos = '50% 40%'): MediaItem =>
  ({ id, kind: 'image', src: `${base}gallery/${id}.jpg`, thumb: `${base}gallery/${id}-t.jpg`, cat, title, caption, pos })

export const media: MediaItem[] = [
  { id: 'watania-tv', kind: 'video', src: `${base}gallery/watania-tv.mp4`, thumb: `${base}gallery/watania-tv-t.jpg`, cat: 'Stage & events',
    title: 'On national TV', caption: 'A guest appearance on Watania 2, Tunisia’s national channel.', pos: '50% 30%' },
  img('hackathon-pitch', 'Stage & events', 'Pitching at Hackathon Tunisia', 'Presenting the “existing solutions” part of a recycling-themed idea at Youth Speak · Maghreb4SDGs.', '30% 40%'),
  img('team-award', 'Stage & events', 'Team award', 'A team moment with the plaque. Proud faces all around.', '50% 38%'),
  img('hiil-stage', 'Stage & events', 'On stage', 'Pitching with a headset mic at an innovation event.', '48% 30%'),
  img('hiil-mic', 'Stage & events', 'Explaining the idea', 'Mic in hand, walking the room through what we built.', '50% 30%'),
  img('hackathon-vr', 'Stage & events', 'VR break', 'Trying a VR headset at the TICDCE corner during Hackathon Tunisia.', '50% 28%'),
  img('right-over-easy', 'Stage & events', 'Right over easy', 'A slide I photographed because it stuck with me.', '50% 50%'),
  img('aiesec-hoodie', 'Clubs & volunteering', 'VP IGT mode', 'A quiet moment between sessions in the IGT hoodie.', '45% 35%'),
  img('beach-cleanup', 'Clubs & volunteering', 'Beach clean-up crew', 'Bags full, hearts fuller. Our 2024 clean-up campaign.', '50% 50%'),
  img('gdsc-workspace', 'Clubs & volunteering', 'The GDSC workspace', 'Our club corner: bean bags, a wall full of ideas and a lot of plans.', '45% 45%'),
  img('gdsc-beanbag', 'Clubs & volunteering', 'Recharging', 'Between tasks, the bean bag always wins.', '50% 55%'),
  img('gdsc-team', 'Clubs & volunteering', 'The GDSC crew', 'With the people who made the events happen.', '50% 68%'),
  img('sticky-note', 'Friends & life', 'A little note', 'Sticky notes, doodles and hearts: the small things.', '50% 40%'),
  img('family-1', 'Family', 'Throwback', 'Childhood with my family.', '50% 40%'),
  img('family-2', 'Family', 'Throwback, the whole crew', 'Childhood laughs with the little ones.', '50% 45%'),
  img('hiil-typing', 'Behind the screen', 'Deep in the build', 'Hackathon mode: laptop on, world off.', '62% 30%'),
  img('wacom-desk', 'Behind the screen', 'Laptop + Wacom', 'My creative setup: where diagrams and designs get drawn.', '75% 32%'),
  img('theatre-1', 'Friends & life', 'A night at the theatre', 'Good seats, better company.', '50% 45%'),
  img('theatre-2', 'Friends & life', 'Theatre, take two', 'We could not stop taking selfies in front of that red velvet.', '50% 45%'),
  img('cafe-meetup', 'Friends & life', 'Café hangout', 'Where plans, and a lot of laughs, get made.', '50% 45%'),
  img('night-crew', 'Friends & life', 'Night crew', 'Evening selfie with the people who make the days lighter.', '50% 45%'),
  img('girls-mirror', 'Friends & life', 'Dressed up', 'Mirror selfie with my girls before heading out.', '50% 35%'),
  img('portrait', 'Friends & life', 'Just me', 'Hair everywhere, smile intact.', '50% 22%'),
]

export const mediaById = (id: string): MediaItem | undefined => media.find(m => m.id === id)
