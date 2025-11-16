import { Dispatch, SetStateAction } from 'react';
import Requests from '../api';

export const getOwners = async (
  setRiskOwners: Dispatch<SetStateAction<{ itemName: string; value: string }[]>>,
) => {
  try {
    const response = await Requests.Auth.getCurrentOrginationUsers(1, 100);
    console.log(response);
    setRiskOwners(
      response.data.users.map((user: any) => {
        return {
          itemName: user.name,
          value: String(user.id),
        };
      }),
    );
  } catch (error) {
    console.log(error);
  }
};