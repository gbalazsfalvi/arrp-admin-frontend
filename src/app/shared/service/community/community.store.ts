import { Injectable } from '@angular/core';
import { EntityState, EntityStore, StoreConfig } from '@datorama/akita';
import { Community } from './community.model';

export interface CommunityState extends EntityState<Community> { }

@Injectable({ providedIn: 'root' })
@StoreConfig({ name: 'community' })
export class CommunityStore extends EntityStore<CommunityState> {

  constructor() {
    super();
  }

}
