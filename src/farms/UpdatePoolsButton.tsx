import React, { useState } from 'react'
import { Contract } from 'ethers'
import styled from 'styled-components'
import { useWeb3 } from '../providers/Web3Provider'
import { useWalletModalToggle } from '../state/application/hooks'
import { useIsTransactionPending, useTransactionAdder } from '../state/transactions/hooks'

const Container = styled.div`
  margin-top: 12px;
`

const Button = styled.button`
  padding: 8px 13px;
  border: 1px solid ${({ theme }) => theme.colors.primary1};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary6};
  color: ${({ theme }) => theme.colors.primaryText1};
  cursor: pointer;
  font-size: 0.76rem;
  font-weight: 800;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`

const Message = styled.div`
  margin-top: 6px;
  color: ${({ theme }) => theme.colors.text2};
  font-size: 0.75rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
`

interface UpdatePoolsButtonProps {
  address: string
  chainId: number
  farmName: string
}

export default function UpdatePoolsButton({ address, chainId: farmChainId, farmName }: UpdatePoolsButtonProps) {
  const { account, chainId, isWrongNetwork, signer, switchNetwork, error: walletError, clearError } = useWeb3()
  const toggleWalletModal = useWalletModalToggle()
  const addTransaction = useTransactionAdder()
  const [working, setWorking] = useState(false)
  const [transactionHash, setTransactionHash] = useState<string>()
  const [error, setError] = useState<string | null>(null)
  const pending = useIsTransactionPending(transactionHash)
  const onFarmNetwork = chainId === farmChainId && !isWrongNetwork

  const updatePools = async () => {
    setError(null)
    clearError()
    if (!account) {
      toggleWalletModal()
      return
    }

    setWorking(true)
    try {
      if (!onFarmNetwork) {
        await switchNetwork()
        return
      }
      if (!signer) throw new Error('Wallet signer is unavailable. Reconnect your wallet and try again.')
      const chef = new Contract(address, ['function massUpdatePools()'], signer)
      const response = await chef.massUpdatePools()
      addTransaction(response, { summary: `Update ${farmName} pools` })
      setTransactionHash(response.hash)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update pools. Check your wallet for details.')
    } finally {
      setWorking(false)
    }
  }

  return (
    <Container>
      <Button type="button" disabled={working || pending} onClick={updatePools}>
        {working ? 'Confirm in wallet...' : pending ? 'Updating Pools...' : 'Update Pools'}
      </Button>
      {!account ? (
        <Message>Connect your wallet to update pools.</Message>
      ) : !onFarmNetwork ? (
        <Message>Switch to BNB Chain to update pools.</Message>
      ) : (
        <Message>Updating pools requires a transaction and gas.</Message>
      )}
      {error && <Message role="alert">{error}</Message>}
      {!onFarmNetwork && walletError && <Message role="alert">{walletError}</Message>}
    </Container>
  )
}
