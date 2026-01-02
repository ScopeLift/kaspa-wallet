import QRCode from 'qrcode.react';
import * as d3 from 'd3';
import { useState, useEffect } from 'react';

export default function Wallet() {
  const [price, setPrice] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isPremium, setIsPremium] = useState(false);
  const [isMerchantMode, setIsMerchantMode] = useState(false);

  useEffect(() => {
    // Live KAS Price
    fetch('https://api.coingecko.com/api/v3/simple/price?ids=kaspa&vs_currencies=usd')
      .then(res => res.json())
      .then(data => setPrice(data.kaspa.usd));

    // Kaspa Community Feed (latest X posts)
    fetch('https://api.rss2json.com/v1/api.json?rss_url=https://twitter.com/search?q=kaspa&src=typed_query&f=live')
      .then(res => res.json())
      .then(data => setPosts(data.items || []));

    // Simple DAG Visualizer
    const svg = d3.select('#dag-viz svg')
      .attr('width', 360)
      .attr('height', 200)
      .style('background', '#000');

    svg.append('circle')
      .attr('cx', 180)
      .attr('cy', 100)
      .attr('r', 60)
      .style('fill', '#001100')
      .style('stroke', '#00ff99')
      .style('stroke-width', 4);

    svg.append('text')
      .attr('x', 180)
      .attr('y', 105)
      .text('Transaction DAG')
      .attr('text-anchor', 'middle')
      .attr('fill', '#00ff99')
      .style('font-size', '18px');
  }, []);

  return (
    <div style={{ padding: '20px', background: '#000', color: '#00ff99', width: '380px', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.8em', textShadow: '0 0 15px #00ff99', marginBottom: '20px' }}>
        Kaspa Nexus 💚
      </h1>

      {/* Core Wallet Buttons */}
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <button style={{ background: '#00ff99', color: '#000', padding: '12px 20px', margin: '5px' }}>Send KAS / Tokens</button>
        <button style={{ background: '#00ff99', color: '#000', padding: '12px 20px', margin: '5px' }}>Receive</button>
        <button style={{ background: '#00ff99', color: '#000', padding: '12px 20px', margin: '5px' }}>Mint KRC20</button>
      </div>

      {/* Kasbot Mode */}
      <div style={{ border: '3px solid #00ff99', borderRadius: '20px', padding: '20px', margin: '30px 0', background: '#001122' }}>
        <h2 style={{ textAlign: 'center' }}>Kasbot Mode 🚀</h2>
        <p>Fast mint/buy/sell KRC20 memecoins</p>
        <input placeholder="Search token (NACHO, KONAN...)" style={{ width: '90%', padding: '10px', margin: '10px 0', background: '#000', border: '1px solid #00ff99', color: '#00ff99' }} />
        <button style={{ width: '45%', margin: '5px' }}>Mint Token</button>
        <button style={{ width: '45%', margin: '5px' }}>Buy Floor</button>
        <button style={{ width: '45%', margin: '5px' }}>Sell</button>
        <p>Pro Snipe Mode (priority): 1 KAS fee</p>
        <QRCode value="kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n" size={180} fgColor="#00ff99" bgColor="#000" />
        <button onClick={() => navigator.clipboard.writeText('kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n')}>
          Unlock Pro Snipe (1 KAS)
        </button>
      </div>

      {/* Buy KAS with Visa Card */}
      <div style={{ border: '3px solid #00ff99', borderRadius: '20px', padding: '20px', margin: '30px 0', background: '#001133' }}>
        <h2 style={{ textAlign: 'center' }}>Buy KAS with Visa Card 💳</h2>
        <p>Direct fiat to your wallet</p>
        <button onClick={() => window.open('https://bitget.com/buy-kaspa', '_blank')} style={{ width: '90%', margin: '10px 0' }}>Bitget (Zero Fees Often)</button>
        <button onClick={() => window.open('https://changenow.io/buy/kaspa', '_blank')} style={{ width: '90%', margin: '10px 0' }}>ChangeNOW (No Sign-Up)</button>
        <button onClick={() => window.open('https://mexc.com/buy-crypto', '_blank')} style={{ width: '90%', margin: '10px 0' }}>MEXC</button>
        <button onClick={() => window.open('https://kraken.com', '_blank')} style={{ width: '90%', margin: '10px 0' }}>Kraken</button>
      </div>

      {/* DAG Visualizer + Price */}
      <div style={{ border: '3px solid #00ff99', borderRadius: '20px', padding: '20px', margin: '30px 0' }}>
        <h2 style={{ textAlign: 'center' }}>DAG Visualizer</h2>
        <div id="dag-viz" style={{ textAlign: 'center' }}>
          <svg />
        </div>
        {price && <p style={{ fontSize: '1.5em', textAlign: 'center' }}>Live KAS Price: ${price.toFixed(4)}</p>}
        <p>Hardware: Ledger • Tangem • OneKey • ELLIPAL</p>
      </div>

      {/* Community Feed */}
      <div style={{ border: '3px solid #00ff99', borderRadius: '20px', padding: '20px', margin: '30px 0', maxHeight: '250px', overflowY: 'scroll' }}>
        <h2 style={{ textAlign: 'center' }}>Kaspa Community Feed</h2>
        {posts.length > 0 ? posts.slice(0, 6).map((post, i) => <p key={i} style={{ fontSize: '0.9em', margin: '8px 0' }}>{post.title}</p>) : <p>Loading latest...</p>}
      </div>

      {/* Premium Subscription */}
      <div style={{ border: '3px solid #00ff99', borderRadius: '20px', padding: '20px', margin: '30px 0' }}>
        <h2 style={{ textAlign: 'center' }}>Premium (5 KAS/month)</h2>
        <p>Alerts • Analytics • Themes • Priority</p>
        {isPremium ? (
          <p style={{ fontSize: '1.8em', textAlign: 'center' }}>✅ PREMIUM ACTIVE</p>
        ) : (
          <>
            <QRCode value="kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n" size={200} fgColor="#00ff99" bgColor="#000" />
            <p style={{ wordBreak: 'break-all' }}><strong>kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n</strong></p>
            <button onClick={() => navigator.clipboard.writeText('kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n')}>
              Activate Premium (5 KAS)
            </button>
          </>
        )}
      </div>

      {/* Merchant POS Mode */}
      <div style={{ border: '3px solid #00ff99', borderRadius: '20px', padding: '20px', margin: '30px 0' }}>
        <h2 style={{ textAlign: 'center' }}>Merchant POS Mode (20 KAS)</h2>
        <p>Accept KAS in store • QR generator • Reports</p>
        {isMerchantMode ? (
          <div>
            <p style={{ fontSize: '1.8em', textAlign: 'center' }}>✅ ACTIVE</p>
            <button>Generate Fixed QR</button>
            <button>Generate Custom QR</button>
          </div>
        ) : (
          <>
            <QRCode value="kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n" size={200} fgColor="#00ff99" bgColor="#000" />
            <p style={{ wordBreak: 'break-all' }}><strong>kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n</strong></p>
            <button onClick={() => navigator.clipboard.writeText('kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n')}>
              Activate Merchant (20 KAS)
            </button>
          </>
        )}
      </div>

      {/* Voluntary Tip Hub */}
      <div style={{ border: '3px solid #00ff99', borderRadius: '20px', padding: '20px', margin: '30px 0' }}>
        <h2 style={{ textAlign: 'center' }}>Tip Hub 💚</h2>
        <p>Tips fuel motivation & updates – any amount!</p>
        <QRCode value="kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n" size={200} fgColor="#00ff99" bgColor="#000" />
        <p style={{ wordBreak: 'break-all' }}><strong>kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n</strong></p>
        <button onClick={() => navigator.clipboard.writeText('kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n')}>
          Copy Address & Tip
        </button>
      </div>
    </div>
  );
}