type MapLinkProps = {
  address?: string;
  // Shown instead of a link when there is no public address,
  // e.g. "Private Performance" or "Live on TV".
  note?: string;
};

// Opens the address in Google Maps in a new tab.
const MapLink = ({ address, note }: MapLinkProps) => {
  if (!address) {
    return <span className="inline-block text-center">🚫 {note}</span>;
  }

  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block text-center bg-gold-100 hover:bg-gold-120 rounded p-1"
    >
      📍 {address}
    </a>
  );
};

export default MapLink;
