import { QueryEntity } from '@datorama/akita';
import { Injectable } from '@angular/core';
import { CommunityState, CommunityStore } from './community.store';

@Injectable({ providedIn: 'root' })
export class CommunityQuery extends QueryEntity<CommunityState> {

  constructor(protected store: CommunityStore) {
    super(store);
  }

}
