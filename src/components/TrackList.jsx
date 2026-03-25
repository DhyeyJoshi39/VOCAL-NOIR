import React from 'react';
import './TrackList.css';

const tracks = [
  { id: 1, title: 'Neon Pulse', artist: 'Midnight Syndicate', time: '3:45', plays: '1.2M' },
  { id: 2, title: 'Cybernetic Dreams', artist: 'Midnight Syndicate', time: '4:12', plays: '890K' },
  { id: 3, title: 'Digital Horizon', artist: 'Midnight Syndicate', time: '5:01', plays: '2.1M' },
  { id: 4, title: 'Glass Memory', artist: 'Midnight Syndicate', time: '3:30', plays: '450K' },
];

const TrackList = () => {
  return (
    <div className="track-list-container">
      <h3 className="headline-lg list-header">Popular</h3>
      <div className="track-list">
        {tracks.map(track => (
          <div key={track.id} className="track-item">
            <span className="label-sm track-num">{track.id}</span>
            <div className="track-info">
              <span className="body-md track-title">{track.title}</span>
              <span className="label-sm track-artist">{track.artist}</span>
            </div>
            <span className="label-sm track-plays">{track.plays}</span>
            <span className="label-sm track-time">{track.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrackList;
