import React, { useState } from 'react';
import { QrCode, Camera, Scan, CheckCircle, AlertCircle } from 'lucide-react';

const QRScanner = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [customerData, setCustomerData] = useState(null);

  const simulateQRScan = () => {
    setIsScanning(true);
    
    // Simulate scanning delay
    setTimeout(() => {
      const mockScanResult = {
        qrCode: 'RR-CUSTOMER-001',
        timestamp: new Date().toISOString(),
        location: 'Electronics Section',
        customerId: 'user-123'
      };
      
      const mockCustomerData = {
        id: 'user-123',
        name: 'Sarah Johnson',
        farcasterProfile: '@sarahj',
        purchaseHistory: [
          { product: 'Wireless Earbuds', date: '2024-01-15', amount: 89.99 },
          { product: 'Phone Case', date: '2024-01-10', amount: 24.99 }
        ],
        preferences: ['Electronics', 'Tech Accessories', 'Audio'],
        loyaltyLevel: 'Gold'
      };
      
      setScanResult(mockScanResult);
      setCustomerData(mockCustomerData);
      setIsScanning(false);
    }, 2000);
  };

  const resetScan = () => {
    setScanResult(null);
    setCustomerData(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">QR Code Scanner</h2>
        <p className="text-text-secondary text-lg">
          Scan customer QR codes to initiate personalized shopping experiences
        </p>
      </div>

      {/* Scanner Interface */}
      <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-8 border border-surface/50">
        <div className="text-center space-y-6">
          {!scanResult ? (
            <>
              {/* Scanner Visual */}
              <div className="relative mx-auto w-64 h-64 bg-surface/30 rounded-xl border-2 border-dashed border-primary/50 flex items-center justify-center">
                {isScanning ? (
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <Scan className="absolute inset-0 w-8 h-8 text-primary m-auto" />
                  </div>
                ) : (
                  <QrCode className="w-16 h-16 text-text-secondary" />
                )}
                
                {/* Scanning Animation */}
                {isScanning && (
                  <div className="absolute inset-0 border-2 border-accent rounded-xl">
                    <div className="absolute top-0 left-0 w-full h-1 bg-accent animate-pulse" style={{
                      animation: 'scan 2s linear infinite'
                    }} />
                  </div>
                )}
              </div>

              {/* Scan Button */}
              <button
                onClick={simulateQRScan}
                disabled={isScanning}
                className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 mx-auto"
              >
                <Camera className="w-5 h-5" />
                <span>{isScanning ? 'Scanning...' : 'Start Scan'}</span>
              </button>

              <p className="text-text-secondary text-sm">
                Click to simulate QR code scanning
              </p>
            </>
          ) : (
            /* Scan Result */
            <div className="space-y-6">
              <div className="flex items-center justify-center space-x-2 text-green-400">
                <CheckCircle className="w-6 h-6" />
                <span className="text-lg font-semibold">Scan Successful!</span>
              </div>

              {/* Scan Details */}
              <div className="bg-surface/30 rounded-lg p-4 text-left">
                <h4 className="font-semibold mb-2">Scan Details</h4>
                <div className="space-y-1 text-sm text-text-secondary">
                  <p><span className="font-medium">QR Code:</span> {scanResult.qrCode}</p>
                  <p><span className="font-medium">Location:</span> {scanResult.location}</p>
                  <p><span className="font-medium">Time:</span> {new Date(scanResult.timestamp).toLocaleString()}</p>
                </div>
              </div>

              <button
                onClick={resetScan}
                className="px-6 py-2 bg-surface border border-surface/50 text-text-primary rounded-lg hover:bg-surface/70 transition-colors"
              >
                Scan Another
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Customer Profile */}
      {customerData && (
        <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-surface/50 animate-slide-up">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
            Customer Profile Loaded
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {customerData.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold">{customerData.name}</h4>
                  <p className="text-text-secondary text-sm">{customerData.farcasterProfile}</p>
                </div>
              </div>
              
              <div className="bg-surface/30 rounded-lg p-3">
                <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                  customerData.loyaltyLevel === 'Gold' ? 'bg-yellow-500/20 text-yellow-400' :
                  customerData.loyaltyLevel === 'Silver' ? 'bg-gray-500/20 text-gray-400' :
                  'bg-bronze-500/20 text-orange-400'
                }`}>
                  {customerData.loyaltyLevel} Member
                </span>
              </div>

              <div>
                <h5 className="font-medium mb-2">Preferences</h5>
                <div className="flex flex-wrap gap-2">
                  {customerData.preferences.map((pref, index) => (
                    <span key={index} className="px-2 py-1 bg-primary/20 text-primary rounded text-xs">
                      {pref}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Purchase History */}
            <div>
              <h5 className="font-medium mb-3">Recent Purchases</h5>
              <div className="space-y-2">
                {customerData.purchaseHistory.map((purchase, index) => (
                  <div key={index} className="bg-surface/30 rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-sm">{purchase.product}</p>
                        <p className="text-text-secondary text-xs">{purchase.date}</p>
                      </div>
                      <span className="text-accent font-medium text-sm">${purchase.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="bg-surface/30 rounded-lg p-4 border border-surface/50">
        <h4 className="font-semibold mb-2 flex items-center">
          <AlertCircle className="w-4 h-4 mr-2 text-accent" />
          How it works
        </h4>
        <ul className="text-sm text-text-secondary space-y-1">
          <li>• Customer scans QR code at store entrance or product display</li>
          <li>• System loads customer profile and purchase history</li>
          <li>• AI generates personalized product recommendations</li>
          <li>• Customer receives recommendations via Farcaster or web interface</li>
        </ul>
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(264px); }
        }
      `}</style>
    </div>
  );
};

export default QRScanner;