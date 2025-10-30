import { AiSendIcon, NewAiIcon } from '@/public/assets/ImageSVG';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IoWaterOutline } from 'react-icons/io5';
import { SlEnergy } from 'react-icons/sl';
import Management from './_components/Management';

const buttons = [
  'What are the most important key insights?',
  'How do we look against our peers?',
  'What should I prioritize today?',
];

const Cards = [
  {
    building: 'Building A',
    number: '128.4 kW',
    isLive: true,
  },
  {
    building: 'Building A',
    number: '97.9 kW',
    isLive: true,
  },
  {
    building: 'Solar Array',
    number: '48.8 kW',
    isLive: true,
  },
  {
    building: 'HVAC System',
    number: '70.8 kW',
    isLive: true,
  },
];

const Cards2 = [
  {
    building: 'Main Inlet',
    number: '8,318 L/h',
    isLive: true,
  },
  {
    building: 'Building A',
    number: '3,466 L/h',
    isLive: true,
  },
  {
    building: 'Building B',
    number: '2,916 L/h',
    isLive: true,
  },
  {
    building: 'Irrigation',
    number: '858 L/h',
    isLive: true,
  },
];

const bannel = [
  {
    number: '-12%',
    description: 'vs. Last Month',
  },
  {
    number: '£2,450',
    description: 'Savings This Week',
  },
  { number: '94.5%', description: 'Efficiency Score' },
];
const bannel2 = [
  {
    number: '-18%',
    description: 'vs. Last Month',
  },
  {
    number: '£890',
    description: 'Savings This Week',
  },
  { number: 'No Leaks', description: 'System Status' },
];

const largCard = [
  {
    number: 346.0,
    description: 'kWh',
  },
  {
    number: 342.7,
    description: 'kWh (predicted)',
  },
];
const largCard2 = [
  {
    number: 15.132,
    description: 'Liters/hour',
  },
  {
    number: 15.014,
    description: 'L/h (predicted)',
  },
];

const overView = [
  {
    value: '42',
    description: 'Connected Smart Meters',
    note: '↑ 8 added this month',
  },
  {
    value: '98.5%',
    description: 'Data Accuracy',
    note: '↑ 0.3% improvement',
  },
  {
    value: '< 2 sec',
    description: 'Sync Latency',
    note: 'Real-time monitoring',
  },
  {
    value: '£3,340',
    description: 'Total Weekly Savings',
    note: '↑ 15% vs baseline',
  },
];

export default function DigitalTwinView() {
  const { t } = useTranslation();
  const [aiActive, setAiActive] = useState(false);

  const handleButtonClick = (buttonText: string) => {
    console.log(`Clicked: ${buttonText}`);
  };
  const [isSending, setIsSending] = useState(false);

  const [chatText, setchatText] = useState('');

  const colorFunction = (condition = 'normal') => {
    const currentView = {
      normal: '#BFBFBF',
      typing: 'white',
    }[condition];
    return currentView;
  };
  return (
    <div className="flex flex-col lg:flex-row justify-between gap-4 relative">
      <div className="w-full flex-1">
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setAiActive(!aiActive)}
            className="text-text px-3 sm:px-4 py-2 rounded-lg border-2 flex items-center border-primary hover:border-border hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm transition-all"
          >
            <NewAiIcon />
            <span className="text-base sm:text-lg lg:text-xl font-bold ms-2 bg-gradient-to-r from-[#2C5085] via-[#236D8B] to-[#12B6AD] text-transparent bg-clip-text">
              {t('Sustain AI')}
            </span>
          </button>
        </div>
        <div className="flex flex-col gap-5">
          <div className="bg-primary flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 p-4 sm:p-5 rounded-md text-bg-1">
            <div className="text-center sm:text-left">
              <h3 className="font-medium text-base sm:text-lg">Energy & Water Digital Twin</h3>
              <p className="text-sm sm:text-base">
                Real-time monitoring and predictive analytics for resource optimization
              </p>
            </div>
            <div className="text-center sm:px-8">
              <span className="text-2xl sm:text-3xl font-medium">98.8%</span>
              <p className="text-sm sm:text-base">Physical-Digital Sync</p>
            </div>
          </div>
          <div className="flex flex-col xl:flex-row justify-between gap-5">
            <Management
              name="Energy Management"
              icon={<SlEnergy />}
              Cards={Cards}
              bannel={bannel}
              color="success"
              largCard={largCard}
            />
            <Management
              name="Water Management"
              icon={<IoWaterOutline />}
              Cards={Cards2}
              bannel={bannel2}
              color="info"
              largCard={largCard2}
            />
          </div>

          <div className="p-3 sm:p-5 border border-border-muted rounded-lg">
            <div className="border border-border-muted rounded-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-0 sm:divide-x divide-solid divide-border-muted">
              {overView.map((item, index) => (
                <div key={index} className="flex-1 p-3 sm:p-4 flex flex-col items-center">
                  <span className="text-2xl sm:text-3xl text-text font-semibold">{item.value}</span>
                  <span className="text-sm sm:text-base text-center text-text">
                    {item.description}
                  </span>
                  <span className="text-success text-xs sm:text-sm">{item.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`overflow-x-hidden overflow-y-auto bg-bg-1 text-text border border-border-muted rounded-lg transition-all duration-500 ease-in-out ${
          aiActive
            ? 'w-full lg:w-[390px] p-4 fixed lg:relative inset-0 lg:inset-auto z-50 lg:z-auto h-screen lg:h-auto opacity-100 translate-x-0'
            : 'w-0 p-0 fixed lg:relative right-0 lg:right-auto z-50 lg:z-auto h-screen lg:h-auto opacity-0 translate-x-full lg:translate-x-0 pointer-events-none border-0'
        }`}
      >
        <div className="flex items-center justify-between pb-2">
          <h1 className="flex items-center text-lg font-bold">
            <NewAiIcon />
            <span className="text-lg sm:text-xl font-bold ms-2 bg-gradient-to-r from-[#2C5085] via-[#236D8B] to-[#12B6AD] text-transparent bg-clip-text">
              {t('Sustain AI')}
            </span>
          </h1>
          <button
            onClick={() => setAiActive(!aiActive)}
            className="h-8 w-8 flex items-center justify-center bg-bg-3 rounded-xl hover:bg-bg-4 transition-colors"
          >
            <span className="text-lg font-bold">×</span>
          </button>
        </div>

        <div className="p-3 sm:p-4 bg-bg-3 rounded-xl my-3">
          <h4 className="font-bold mb-2 text-sm sm:text-base">{t('Priority Recommendation')}</h4>
          <span className="text-xs sm:text-sm">
            {t(
              `Start with high-severity outliers in Scope 2 emissions - 3 records exceed baselines by 250%+`,
            )}
          </span>
        </div>
        <b className="text-sm sm:text-base">Quick Actions</b>
        <div className="flex flex-col gap-3 mt-3">
          {buttons.map((buttonText, index) => (
            <button
              key={index}
              onClick={() => handleButtonClick(buttonText)}
              className="bg-bg-1 text-text border-2 border-border-muted rounded-lg p-3 sm:p-4 text-left text-sm sm:text-base font-medium hover:bg-bg-4 hover:border-border hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm transition-all duration-200"
            >
              {t(buttonText)}
            </button>
          ))}
        </div>

        <div className="bg-bg-3 w-full rounded-xl mt-6 lg:mt-[30%] relative border border-border-muted">
          <textarea
            onChange={(e) => setchatText(e.target.value)}
            className="bg-transparent w-full rounded-xl border-none outline-none p-2 text-sm sm:text-base resize-none"
            rows={4}
            placeholder="Ask me anything..."
          />
          <button
            className={`flex items-center justify-center rounded-full absolute right-2 bottom-2 ${
              chatText.length > 0 ? 'bg-primary' : 'bg-bg-4'
            } w-8 h-8 sm:w-10 sm:h-10 ${isSending && 'bg-text!important'} transition-colors`}
          >
            <AiSendIcon color={colorFunction(chatText.length > 0 ? 'typing' : 'normal')} />
          </button>
        </div>
      </div>
    </div>
  );
}
