import { Customer } from '@/types/game';
import { Button } from '@/components/ui/button';
import customer1Img from '@/assets/customer1.png';
import customerPinkImg from '@/assets/customer-pink.png';
import customerBlueImg from '@/assets/customer-blue.png';
import customerGreenImg from '@/assets/customer-green.png';

interface CustomerAreaProps {
  customers: Customer[];
  onFulfillOrder: (customerId: string) => void;
}

export const CustomerArea = ({ customers, onFulfillOrder }: CustomerAreaProps) => {
  const getCustomerImage = (avatar: string) => {
    switch (avatar) {
      case 'customer-pink': return customerPinkImg;
      case 'customer-blue': return customerBlueImg;
      case 'customer-green': return customerGreenImg;
      default: return customer1Img;
    }
  };

  if (customers.length === 0) {
    return (
      <div className="mx-2 mb-2 p-3 bg-white/80 backdrop-blur-sm rounded-xl text-center text-muted-foreground">
        <p className="text-sm">Nenhum cliente por enquanto... 😴</p>
      </div>
    );
  }

  return (
    <div className="mx-1 mb-1">
      <div className="flex gap-1 justify-center overflow-x-auto pb-1 px-1">
        {customers.slice(0, 2).map((customer) => (
          <div
            key={customer.id}
            className="bg-white/95 backdrop-blur-sm rounded-lg p-1.5 shadow-kawaii flex flex-col items-center min-w-[100px] max-w-[110px] flex-shrink-0 border-2 border-kawaii-pink/20"
          >
            {/* Customer Avatar */}
            <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-kawaii-pink mb-1">
              <img 
                src={getCustomerImage(customer.avatar)} 
                alt={customer.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Customer Info */}
            <div className="flex-1 text-center mb-1">
              <h3 className="font-bold text-xs text-foreground mb-0.5">{customer.name}</h3>
              <p className="text-xs text-muted-foreground mb-1">
                <span className="font-semibold">{getItemDisplayName(customer.request)}</span>
              </p>
              <div className="flex gap-1 justify-center mb-1">
                <span className="resource-coin px-1 py-0.5 rounded-full text-xs font-bold">
                  +{customer.reward.coins}
                </span>
                <span className="resource-gem px-1 py-0.5 rounded-full text-xs font-bold">
                  +{customer.reward.gems}
                </span>
              </div>
            </div>
            
            {/* Fulfill Button - Smaller */}
            <Button
              onClick={() => onFulfillOrder(customer.id)}
              className="kawaii-button text-xs px-2 py-1 h-7 w-full font-bold touch-manipulation rounded-lg"
            >
              🎁 Entregar
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

function getItemDisplayName(itemType: string): string {
  const displayNames: Record<string, string> = {
    'apple': 'Maçã',
    'orange': 'Laranja',
    'grapes': 'Uva',
    'strawberry': 'Morango',
    'banana': 'Banana',
    'kiwi': 'Kiwi',
    'tree-apple': 'Árvore de Maçã',
    'tree-orange': 'Árvore de Laranja',
    'tree-grapes': 'Árvore de Uva',
    'tree-strawberry': 'Árvore de Morango',
    'tree-banana': 'Árvore de Banana',
    'tree-kiwi': 'Árvore de Kiwi',
    'juice-apple': 'Suco de Maçã',
    'juice-orange': 'Suco de Laranja',
    'juice-grapes': 'Suco de Uva',
    'juice-strawberry': 'Suco de Morango',
    'juice-banana': 'Suco de Banana',
    'juice-kiwi': 'Suco de Kiwi',
    'pie-apple': 'Torta de Maçã',
    'pie-orange': 'Torta de Laranja',
    'pie-grapes': 'Torta de Uva',
    'pie-strawberry': 'Torta de Morango',
    'pie-banana': 'Torta de Banana',
    'pie-kiwi': 'Torta de Kiwi',
    'cake-apple': 'Bolo de Maçã',
    'cake-orange': 'Bolo de Laranja',
    'cake-grapes': 'Bolo de Uva',
    'cake-strawberry': 'Bolo de Morango',
    'cake-banana': 'Bolo de Banana',
    'cake-kiwi': 'Bolo de Kiwi',
    'mixed-basket': 'Cesta Mista',
    'special-banquet': 'Banquete Especial',
  };
  
  return displayNames[itemType] || itemType;
}