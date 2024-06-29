import { Identifiable } from "../../common/base-entity";
import { CommunityDTO } from "../../openapi";
import { CommunityState } from "./community.store";



export interface Community extends Identifiable<CommunityState> {
  id?: string;
  name?: string;
  currentCommunityValue?: number;
  totalCommunityValue?: number;
  sepruk?: number;
  lastMessage?: string;
  lastAdmin?: string;
  typeOfCommunityWork?: number;
  firstName?: string;
  lastName?: string;
  koziszorzo?: string;
}
export function toCommunities(dtos: CommunityDTO[]): Community[] {
  return dtos.map(dto => toCommunity(dto));
}
export function toCommunity(dto: CommunityDTO): Community {
  return {
    id: dto.identifier,
    name: dto.name,
    currentCommunityValue: dto.currentCommunityValue,
    totalCommunityValue: dto.totalCommunityValue,
    sepruk: dto.sepruk,
    lastMessage: dto.lastMessage,
    lastAdmin: dto.lastAdmin,
    typeOfCommunityWork: dto.typeOfCommunityWork,
    firstName: dto.firstName,
    lastName: dto.lastName,
    koziszorzo: dto.koziszorzo,

  } as Community;
}
