'use client';

import { environment } from '@/data/DueDiligence';
import Criterion from './Criterion';
import PRIAlignment from './PRIAlignment';

function Environment() {
  return (
    <div className="bg-white dark:bg-bg-2 rounded-md p-5 border border-subtle">
      <div className="text-start">
        <h2 className="font-bold text-xl">{environment.category}</h2>
        <p className="text-muted font-semibold dark:text-white">{environment.description}</p>
      </div>

      <div className="mt-5">
        {environment.topics.map((item, i) => (
          <div key={i}>
            <div className="mt-5 text-start">
              <h3 className="font-bold text-lg">{item.title}</h3>
              <span className=" text-muted font-semibold dark:text-white">
                {item.criteria.length} assessments • PRI-aligned due diligence criteria
              </span>
            </div>

            <div className="border border-subtle rounded-md p-4 mt-4">
              {item.criteria.map((cer, i) => (
                <div key={i} className='rounded-md overflow-x-auto border border-subtle mb-5'>
                  <table className="w-[1700px] text-start">
                    <thead className="bg-bg-4 dark:bg-bg-2 border-b border-subtle">
                      <tr>
                        <th className="text-start px-4 py-3 font-medium max-w-[350px]">
                          {cer.reference}
                        </th>
                        <th className="text-start px-4 py-3 font-medium">Status</th>
                        <th className="text-start px-4 py-3 font-medium">Assessment Level</th>
                        <th className="text-start px-4 py-3 font-medium">
                          Evidence & Documentation Add URL
                        </th>
                        <th className="text-start px-4 py-3 font-medium">Owner</th>
                      </tr>
                    </thead>

                    <tbody>
                      <Criterion criterion={cer} />
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <PRIAlignment />
    </div>
  );
}

export default Environment;
