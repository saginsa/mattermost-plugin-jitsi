import {connect} from 'react-redux';

import {getTheme} from 'mattermost-redux/selectors/entities/preferences';
import {getCurrentTeam} from 'mattermost-redux/selectors/entities/teams';

import {GlobalState} from 'types';
import {RingInfo} from 'ring';
import {displayUsernameForUser} from 'utils/user_utils';

import {RingNotice} from './ring_notice';

function mapStateToProps(state: GlobalState) {
    const team = getCurrentTeam(state);
    return {
        theme: getTheme(state),
        teamName: (team && team.name) || '',
        names: (ring: RingInfo) => {
            const creator = state.entities.users.profiles[ring.userId];
            const channel = state.entities.channels.channels[ring.channelId];
            const direct = !channel || channel.type === 'D' || channel.type === 'G';
            return {
                creatorName: creator ? displayUsernameForUser(creator, state.entities.general.config) : '',
                channelName: direct ? '' : channel.display_name
            };
        }
    };
}

export default connect(mapStateToProps)(RingNotice);
