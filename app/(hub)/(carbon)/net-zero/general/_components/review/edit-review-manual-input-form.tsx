import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { CalendarIcon, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { useEmissionsReviewStore } from '@/lib/stores/emissionsReviewStore';
import { Request } from '@/lib/api/request';

function EditReviewManualInputForm() {
  const {
    collectedData,
    selectedRow,
    selectedItemsId,
    allItemSpecificities,
    emissionsAll,
    associatedFactors,
    emissions,
    isLoading,
    error,
    fetchCollectedData,
  } = useEmissionsReviewStore();

  const { t } = useTranslation();

  // Get current dataset and item from Zustand
  const currentDataset = collectedData.find((item) => item.id === selectedRow);
  const currentItem = currentDataset?.items[selectedItemsId ?? 0];

  // Local state
  const [QuantityOpened, setQuantityOpened] = useState(false);
  const QuantityOpen = () => setQuantityOpened(true);
  const QuantityClose = () => setQuantityOpened(false);

  const [submitLoading, setSubmitLoading] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<any>(null);
  const [selectedEFactors, setSelectedEFactors] = useState<any>(null);
  const [selectedUom, setSelectedUom] = useState<any>(null);
  const [selectedReporting, setSelectedReporting] = useState<string | null>(null);
  const [selectedEmissions, setSelectedEmissions] = useState('');
  const [Quantity, SetQuantity] = useState<any>(null);
  const [startDateValue, setStartDateValue] = useState<Date | undefined>();
  const [endDateValue, setEndDateValue] = useState<Date | undefined>();
  const [companyAssetSelected, setCompanyAssetSelected] = useState<string>('');

  const [inputValues, setInputValues] = useState<any>({});
  const [dataByActivity, setDataByActivity] = useState<any[]>([]);
  const [dataEFactorByActivity, setDataEFactorByActivity] = useState<string[]>([]);
  const [dataUOMByActivity, setDataUOMByActivity] = useState<string[]>([]);
  const [dataActivityByEmissions, setDataActivityByEmissions] = useState<string[]>([]);

  const [formValues, setFormValues] = useState({
    source_physical: '',
    source_service: '',
    location_specificity: '',
  });

  //  //console.log(dataByActivity);
  //  //console.log(selectedUom);

  //  //console.log(dataUOMByActivity);
  const assignDataBasedOnEmissions = (emission, activity, eFactor, uom) => {
    let filteredData;
    //console.log(filteredData);

    if (emission) {
      const filtredEmissionId = emissionsAll?.find((em) => em.asset === emission)?.id;
      const filtredCustomFactor = associatedFactors.filter(
        (em) => em?.emissionSourceId === filtredEmissionId,
      );

      // استخراج الأنشطة الفريدة
      const activityValues = filtredCustomFactor.map((item) => item.activity);
      const uniqueActivities = Array.from(new Set(activityValues.map(JSON.stringify))).map(
        JSON.parse,
      );
      const formattedActivities = uniqueActivities.map((activity) => {
        const entries = Object.entries(activity).map(([key, value]) => `${key}:${value}`);
        return entries.length > 1 ? `${entries.join(' || ')}` : `${entries[0]}`;
      });

      setDataActivityByEmissions(formattedActivities);
      setDataByEmissions(filtredCustomFactor);
    }

    if (activity) {
      const dataByActivity = associatedFactors.filter((item) => {
        return Object.entries(activity).every(([key, value]) => item.activity[key] === value);
      });
      setDataByActivity(dataByActivity);
      filteredData = dataByActivity;
      // فلترة eFactors غير null
      const eFactorsValues = dataByActivity
        .map((item) => item.eFactors)
        .filter((eFactors) => eFactors !== null);

      // تنسيق eFactors
      const uniqueEFactors = Array.from(new Set(eFactorsValues.map(JSON.stringify))).map(
        JSON.parse,
      );
      const formattedEFactors = uniqueEFactors.map((eFactors) => {
        const entries = Object.entries(eFactors).map(([key, value]) => `${key}:${value}`);
        return entries.length > 1 ? `${entries.join(' || ')}` : `${entries[0]}`;
      });

      setDataEFactorByActivity(formattedEFactors);
    }

    if (eFactor) {
      const dataByEfactor =
        filteredData ||
        dataByActivity.filter((item) => {
          return (
            item.eFactors &&
            Object.entries(eFactor).every(([key, value]) => item.eFactors[key] === value)
          );
        });
      setCustomFactors(dataByEfactor);
      const UOMValues = dataByEfactor.map((item) => item.uom).filter((uom) => uom !== null); // تجاهل null

      // تنسيق UOM
      const uniqueUOM = Array.from(new Set(UOMValues.map(JSON.stringify))).map(JSON.parse);
      const formattedUOM = uniqueUOM.map((UOM) => {
        const entries = Object.entries(UOM).map(([key, value]) => `${key}:${value}`);
        return entries.length > 1 ? `${entries.join(' || ')}` : `${entries[0]}`;
      });
      //console.log(formattedUOM);

      setDataUOMByActivity(formattedUOM);
    }

    if (uom) {
      const dataByUOM = dataByActivity.filter((item) => {
        return item.uom && Object.entries(uom).every(([key, value]) => item.uom[key] === value);
      });
      setCustomFactors(dataByUOM);
      const UOMValues = dataByUOM.map((item) => item.uom).filter((uom) => uom !== null); // تجاهل null

      const uniqueUOM = Array.from(new Set(UOMValues.map(JSON.stringify))).map(JSON.parse);
      const formattedUOM = uniqueUOM.map((UOM) => {
        const entries = Object.entries(UOM).map(([key, value]) => `${key}:${value}`);
        return entries.length > 1 ? `${entries.join(' || ')}` : `${entries[0]}`;
      });

      //console.log(dataByUOM);
    }
  };

  // Form submission handler
  const handledFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentItem) return;

    setSubmitLoading(true);

    const newJsonValues = {
      [(currentItem as any).id]: {
        fromDate: startDateValue ? format(startDateValue, 'dd/MM/yyyy') : '',
        toDate: endDateValue ? format(endDateValue, 'dd/MM/yyyy') : '',
        activity: selectedActivity === 'No Options' ? null : selectedActivity,
        eFactor: selectedEFactors === 'No Options' ? null : selectedEFactors,
        uom: selectedUom === 'No Options' ? null : selectedUom,
        asset_type_id: dataByActivity?.[0]?.emissionSourceId,
        companyAssetId: currentItem.companyAsset?.id || (currentItem as any).companyAssetId,
        quantity: Quantity || {},
        reportingYear:
          selectedReporting === 'No Options' ? null : Number(selectedReporting) || null,
        SourcePhysicalId:
          allItemSpecificities?.source_physical?.find(
            (item: any) => item.source === formValues.source_physical,
          )?.id || '',
        SourceServiceId:
          allItemSpecificities?.source_service?.find(
            (item: any) => item.source === formValues.source_service,
          )?.id || '',
        LocationSpecificityId:
          allItemSpecificities?.location_specificity?.find(
            (item: any) => item.location === formValues.location_specificity,
          )?.id || '',
      },
    };

    try {
      await Request.put('/batch_inputs/update_inputs', newJsonValues);
      setSubmitLoading(false);
      await fetchCollectedData('manual', 1);
      await fetchCollectedData('batch', 1);
      toast.success('Form Data Updated Successfully');
    } catch (error: any) {
      setSubmitLoading(false);
      const errorMsg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.response?.data?.validation_errors?.[0]?.message ||
        'An error occurred';
      toast.error(errorMsg);
    }
  };

  // rest All Inputs Fun
  const restAllInputs = () => {
    setSelectedEmissions(null);
    setSelectedActivity(null);
    setSelectedEFactors(null);
    setSelectedUom(null);
    setInputValues({});
    setDataByActivity([]);
    setStartDateValue(null);
    setEndDateValue(null);
  };
  const handleInputChange = (key, value, section) => {
    // //console.log("🚀 ~ handleInputChange ~ section:", section);
    setInputValues((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };
  const handleSaveAdditionalPayload = (item) => {
    // setInputValues({})
    switch (item) {
      case 'quantityKeys':
        SetQuantity(inputValues?.quantityKeys);
        QuantityClose();
        break;

      default:
        break;
    }
  };
  // form.setValues useEffect
  const getSpecificity = (items, id, key) =>
    (id && items?.find((item) => item?.id === id)?.[key]) || '';

  const formatDate = (date) => (date ? dayjs(date).format('DD/MM/YYYY') : '');

  useEffect(() => {
    const selectedItem = data?.items[selectedItemsId] || {};
    // //console.log(String(selectedItem?.reportingYear));
    assignDataBasedOnEmissions(null, null, selectedEFactors);
    form.setValues({
      assetsType: selectedEmissions,
      assets: companyAssetSelected,
      activity: selectedActivity === 'No Options' ? null : selectedActivity,
      eFactors: selectedEFactors === 'No Options' ? null : selectedEFactors,
      uom: selectedUom === 'No Options' ? null : selectedUom || null,
      reportingYear: selectedReporting || '',
      fromDate: (startDateValue && formatDate(startDateValue)) || '',
      toDate: (endDateValue && formatDate(endDateValue)) || '',
      quantity: Quantity || null,
      source_physical: getSpecificity(
        allItemSpecificities?.source_physical,
        selectedItem.SourcePhysicalId,
        'source',
      ),
      source_service: getSpecificity(
        allItemSpecificities?.source_service,
        selectedItem?.SourceServiceId,
        'source',
      ),
      location_specificity: getSpecificity(
        allItemSpecificities?.location_specificity,
        selectedItem?.LocationSpecificityId,
        'location',
      ),
    });
  }, [
    companyAssetSelected,
    selectedActivity,
    selectedEFactors,
    selectedUom,
    Quantity,
    selectedReporting,
    startDateValue,
    endDateValue,
  ]);
  useEffect(() => {
    const selectedItem = data?.items[selectedItemsId] || {};
    const emissionsId = selectedItem?.customFactor?.emissionSourceId;
    const SelectedEmissions = emissionsAll?.find((em) => em.id === emissionsId);
    // //console.log(selectedItem.customFactor?.activity);
    setSelectedReporting(String(selectedItem?.reportingYear));
    setStartDateValue(new Date(selectedItem.fromDate) || null);
    setEndDateValue(new Date(selectedItem.toDate) || null);
    setCompanyAssetSelected(selectedItem.companyAsset?.assetName || null);
    setSelectedEmissions(SelectedEmissions?.asset);
    assignDataBasedOnEmissions(SelectedEmissions?.asset);
    setSelectedActivity(selectedItem.customFactor?.activity || null);
    assignDataBasedOnEmissions(null, selectedItem.customFactor?.activity);
    setSelectedEFactors(selectedItem.customFactor?.eFactors || null);
    setSelectedUom(selectedItem.customFactor?.uom || null);

    SetQuantity(selectedItem?.quantity || null);
    // assignDataBasedOnEmissions(null, );
  }, [data]);

  const { t } = useTranslation();

  return (
    <>
      {loading || !CustomFactors ? (
        <Loading />
      ) : AssetsError ? (
        <h1 className="capitalize text-center">{AssetsError}</h1>
      ) : (
        <form
          className="w-full px-10 py-4 bg-white dark:bg-[#282828] dark:text-white shadow-md rounded-xl"
          onSubmit={form.onSubmit(handledFormSubmit)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-x-5 md:gap-x-10 lg:gap-x-28 gap-y-10 text-start">
            <DateInput
              {...form.getInputProps('fromDate')}
              key={form.key('fromDate')}
              label="From"
              placeholder="DD/MM/YYYY"
              valueFormat="DD/MM/YYYY"
              rightSection={<FaCalendarDay />}
              value={startDateValue}
              onChange={setStartDateValue}
              radius={10}
              size="md"
            />
            <DateInput
              {...form.getInputProps('toDate')}
              key={form.key('toDate')}
              label="To"
              placeholder="DD/MM/YYYY"
              valueFormat="DD/MM/YYYY"
              value={endDateValue}
              onChange={setEndDateValue}
              rightSection={<FaCalendarDay />}
              radius={10}
              size="md"
            />

            <TextInput
              label="Assets"
              placeholder="Choose"
              value={companyAssetSelected}
              radius={10}
              size="md"
              readOnly
              classNames={{
                input: 'dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700',
              }}
            />

            <Tooltip
              multiline
              w={220}
              radius={'md'}
              withArrow
              transitionProps={{ duration: 200 }}
              label={
                <span className="capitalize flex justify-center text-center">
                  please select asset first
                </span>
              }
              hidden={companyAssetSelected || (companyAssetSelected && emissions.length !== 0)}
            >
              <Select
                {...form.getInputProps('assetsType')}
                key={form.key('assetsType')}
                disabled={emissions.length == 0 || !companyAssetSelected}
                label={`Emission Source`}
                placeholder="Choose"
                onChange={(value) => {
                  setSelectedEmissions(value ? value : '');
                  assignDataBasedOnEmissions(value);
                  setInputValues({});
                  setSelectedActivity(null);
                  setSelectedEFactors(null);
                  setSelectedUom(null);
                  SetQuantity(null);
                  setDataByActivity([]);
                }}
                value={selectedEmissions}
                data={emissions}
                radius={10}
                size="md"
                rightSection={' '}
                readOnly
              />
            </Tooltip>
            {/* open activity */}
            <Tooltip
              multiline
              w={220}
              radius={'md'}
              withArrow
              transitionProps={{ duration: 200 }}
              hidden={!selectedEmissions || (selectedEmissions && dataByEmissions.length !== 0)}
              label={
                <span className="capitalize flex justify-center text-center">
                  there is no Custom Factor in this Emission Source
                </span>
              }
            >
              <Select
                {...form.getInputProps('activity')}
                key={form.key('activity')}
                label="Activity"
                radius={10}
                placeholder="Choose"
                rightSection={<IoIosArrowDown />}
                onChange={(e) => {
                  if (e) {
                    if (e === 'No Options') {
                      setSelectedActivity('No Options'); // حفظ "No Options" عند اختياره
                    } else {
                      const activity = Object.fromEntries(
                        e.split(' || ').map((pair) => pair.split(':')),
                      );
                      setSelectedActivity(activity);
                      assignDataBasedOnEmissions(null, activity);
                    }
                    // //console.log(selectedActivity);
                  } else {
                    setSelectedActivity(null);
                    SetQuantity(null);
                    setDataByActivity([]);
                    setInputValues({});
                    setSelectedReporting(null);
                  }
                  setSelectedEFactors(null);
                  setSelectedUom(null);
                }}
                data={
                  dataActivityByEmissions?.length > 0
                    ? dataActivityByEmissions
                    : [{ label: 'No Options', value: 'No Options' }]
                }
                value={
                  selectedActivity === 'No Options'
                    ? 'No Options' // إظهار "No Options" عند اختياره
                    : selectedActivity
                      ? typeof selectedActivity === 'object'
                        ? Object.entries(selectedActivity)
                            .map(([key, value]) => `${key}:${value}`)
                            .join(' || ')
                        : selectedActivity
                      : ''
                }
                disabled={!selectedEmissions}
              />
            </Tooltip>

            <Select
              {...form.getInputProps('eFactors')}
              key={form.key('eFactors')}
              label="E-Factors"
              placeholder="Choose"
              rightSection={<IoIosArrowDown />}
              radius={10}
              onChange={(e) => {
                if (e) {
                  if (e === 'No Options') {
                    setSelectedEFactors('No Options');
                    assignDataBasedOnEmissions(null, null, 'No Options');
                  } else {
                    const eFactors = Object.fromEntries(
                      e.split(' || ').map((pair) => pair.split(':')),
                    );
                    setSelectedEFactors(eFactors);
                    assignDataBasedOnEmissions(null, null, eFactors);
                  }
                  // //console.log(selectedActivity);
                } else {
                  setSelectedEFactors(null);
                }
              }}
              value={
                selectedEFactors === 'No Options'
                  ? 'No Options' // إظهار "No Options" عند اختياره
                  : selectedEFactors
                    ? typeof selectedEFactors === 'object'
                      ? Object.entries(selectedEFactors)
                          .map(([key, value]) => `${key}:${value}`)
                          .join(' || ')
                      : selectedEFactors
                    : ''
              }
              data={
                dataEFactorByActivity?.length > 0
                  ? dataEFactorByActivity
                  : [{ label: 'No Options', value: 'No Options' }]
              }
              disabled={!selectedActivity}
            />

            <Select
              {...form.getInputProps('uom')}
              key={form.key('uom')}
              rightSection={<IoIosArrowDown />}
              label="UOM"
              radius={10}
              placeholder="Choose"
              onChange={(e) => {
                if (e) {
                  if (e === 'No Options') {
                    setSelectedUom('No Options'); // حفظ "No Options" عند اختياره
                    assignDataBasedOnEmissions(null, null, null, 'No Options');
                  } else {
                    const UOM = Object.fromEntries(e.split(' || ').map((pair) => pair.split(':')));
                    setSelectedUom(UOM);
                    assignDataBasedOnEmissions(null, null, null, UOM);
                  }
                  // //console.log(selectedActivity);
                } else {
                  setSelectedUom(null);
                }
              }}
              value={
                selectedUom === 'No Options'
                  ? 'No Options' // إظهار "No Options" عند اختياره
                  : selectedUom
                    ? typeof selectedUom === 'object'
                      ? Object.entries(selectedUom)
                          .map(([key, value]) => `${key}:${value}`)
                          .join(' || ')
                      : selectedUom
                    : ''
              }
              data={
                dataUOMByActivity?.length > 0
                  ? dataUOMByActivity
                  : [{ label: 'No Options', value: 'No Options' }]
              }
              disabled={!selectedActivity || !selectedEFactors}
            />

            {/* open quantity */}
            <div className="flex items-start justify-end flex-col">
              <Tooltip
                multiline
                w={220}
                radius={'md'}
                withArrow
                transitionProps={{ duration: 200 }}
                className={`${
                  !selectedActivity
                    ? 'hidden'
                    : selectedActivity && dataByActivity?.[0]?.quantityKeys !== null && 'hidden'
                }`}
                label={<span className="capitalize flex justify-center">there is no Quantity</span>}
              >
                <Button
                  disabled={selectedActivity === null || dataByActivity?.[0]?.quantityKeys === null}
                  radius={10}
                  size="md"
                  className={`relative z-10 w-full bg-primary hover:bg-primary  ${
                    (form.errors?.quantity ? '  bg-red-500 hover:bg-red-500' : '',
                    selectedActivity === null ? 'cursor-not-allowed' : 'cursor-pointer')
                  }`}
                  onClick={QuantityOpen}
                >
                  + {t('Add Quantity')}
                  {Quantity != undefined && (
                    <IoIosCheckmarkCircle
                      className="absolute text-white top-1 right-1 z-20"
                      color="white"
                    />
                  )}
                </Button>
              </Tooltip>
              <p className="capitalize text-red-500 text-sm">{form.errors.quantity}</p>
            </div>
            <Select
              {...form.getInputProps('reportingYear')}
              key={form.key('reportingYear')}
              rightSection={<IoIosArrowDown />}
              label="Reporting Year"
              placeholder="Enter Year..."
              radius={10}
              size="md"
              data={
                dataByActivity?.[0]?.acceptableYears
                  ? dataByActivity[0]?.acceptableYears.map((num) => `${num}`)
                  : ['No options']
              }
              clearable
              disabled={selectedActivity === null || dataByActivity[0]?.acceptableYears === null}
              value={selectedReporting}
              onChange={setSelectedReporting}
            />

            <Select
              {...form.getInputProps('location_specificity')}
              key={form.key('location_specificity')}
              rightSection={<IoIosArrowDown />}
              label="Location Specificity"
              radius={10}
              size="md"
              placeholder="Choose"
              data={allItemSpecificities?.location_specificity?.map((item) => item.location)}
              classNames={{
                input: 'dark:bg-[#2d2d2d] dark:text-white',
                dropdown: 'dark:bg-[#2d2d2d]',
                item: 'dark:text-white',
              }}
              clearable
            />
            <Select
              {...form.getInputProps('source_physical')}
              key={form.key('source_physical')}
              rightSection={<IoIosArrowDown />}
              label="Source Physical"
              radius={10}
              size="md"
              placeholder="Choose"
              data={allItemSpecificities?.source_physical?.map((item) => item.source)}
              classNames={{
                input: 'dark:bg-[#2d2d2d] dark:text-white',
                dropdown: 'dark:bg-[#2d2d2d]',
                item: 'dark:text-white',
              }}
            />
            <Select
              {...form.getInputProps('source_service')}
              key={form.key('source_service')}
              rightSection={<IoIosArrowDown />}
              label="Source Service"
              radius={10}
              size="md"
              placeholder="Choose"
              // onChange={setSelectedUom}
              // value={selectedUom}
              data={allItemSpecificities?.source_service?.map((item) => item.source)}
              classNames={{
                input: 'dark:bg-[#2d2d2d] dark:text-white',
                dropdown: 'dark:bg-[#2d2d2d]',
                item: 'dark:text-white',
              }}
            />

            <div></div>
            <Button
              onClick={() => {
                onClose();
                // setSelectedRow(null);
                setSelectedItems(null);
              }}
              color=""
              radius={10}
              size="md"
              className="w-full bg-red-700 hover:bg-red-700"
            >
              Cancel
            </Button>
            <Button
              type={'submit'}
              disabled={submitLoading}
              color=""
              radius={10}
              size="md"
              className="w-full bg-[#00C0A9] hover:bg-[#00C0A9] text-white"
            >
              {submitLoading ? (
                <Loading />
              ) : (
                <span className="flex items-center ">
                  <FaRegCircleCheck className="me-1" /> {t('Confirm')}
                </span>
              )}
            </Button>

            {QuantityOpened && (
              <ManualInputPopUp
                opened={QuantityOpened}
                close={QuantityClose}
                t={t}
                handleSaveAdditionalPayload={handleSaveAdditionalPayload}
                handleInputChange={handleInputChange}
                title={'Quantity'}
                item={'quantityKeys'}
                customFactors={dataByActivity}
                inputValues={inputValues}
                PopUpInputs={data?.items?.[selectedItemsId]?.quantity}
              />
            )}
          </div>
        </form>
      )}
    </>
  );
}

export default EditReviewManualInputForm;
